import React, { useRef, useState, useEffect } from 'react';
import playButton from "./photos/play-button-arrowhead.png";
import speaker from "./photos/speaker-filled-audio-tool.png";
import muteButton from "./photos/mute.png";

function VideoPlayer({ video }) {
    const videoRef      = useRef(null);
    const containerRef  = useRef(null);
    const [isPlayed,  setIsPlayed]  = useState(false);
    const [isMuted,   setIsMuted]   = useState(false);
    const thumbDone     = useRef(false);

    useEffect(() => {
        if (!video) return;
        thumbDone.current = false;
        setIsPlayed(false);

        const v = videoRef.current;
        if (!v) return;

        // Imperatively force muted autoplay to grab first frame
        v.muted   = true;
        v.volume  = 0;
        v.currentTime = 0;

        const onCanPlay = () => {
            if (thumbDone.current) return;
            v.play().then(() => {
                // Let one frame render, then freeze
                const onFrame = () => {
                    thumbDone.current = true;
                    v.pause();
                    v.muted  = false;
                    v.volume = 1;
                };
                // requestVideoFrameCallback is the most reliable way
                if (typeof v.requestVideoFrameCallback === 'function') {
                    v.requestVideoFrameCallback(onFrame);
                } else {
                    // fallback: wait 100ms
                    setTimeout(onFrame, 100);
                }
            }).catch(() => {
                v.muted  = false;
                v.volume = 1;
            });
        };

        v.addEventListener('canplay', onCanPlay, { once: true });
        v.load();

        return () => {
            v.removeEventListener('canplay', onCanPlay);
        };
    }, [video]);

    // Pause when scrolled out of view
    useEffect(() => {
        const onScroll = () => {
            if (!containerRef.current || !videoRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            if (rect.top < 0 && isPlayed) {
                videoRef.current.pause();
                setIsPlayed(false);
            }
        };
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, [isPlayed]);

    const handleClick = () => {
        const v = videoRef.current;
        if (!v) return;
        if (isPlayed) {
            v.pause();
            setIsPlayed(false);
        } else {
            v.currentTime = 0;
            v.muted  = isMuted;
            v.volume = isMuted ? 0 : 1;
            v.play().catch(() => {});
            setIsPlayed(true);
        }
    };

    const handleMute = (val) => {
        setIsMuted(val);
        if (videoRef.current) {
            videoRef.current.muted  = val;
            videoRef.current.volume = val ? 0 : 1;
        }
    };

    return (
        <div style={{ position: 'relative' }} ref={containerRef}>
            <video
                ref={videoRef}
                src={video}
                style={{ display: 'block', width: '100%', maxHeight: '585px', backgroundColor: '#000' }}
                onClick={handleClick}
                onTouchStart={handleClick}
                onEnded={() => setIsPlayed(false)}
                playsInline
                preload="auto"
            />

            {!isPlayed && (
                <img
                    className="video-player-play-button"
                    src={playButton}
                    alt="play"
                    onClick={handleClick}
                    style={{ cursor: 'pointer' }}
                />
            )}

            {isMuted
                ? <img className="video-player-mute-button" src={muteButton} onClick={() => handleMute(false)} alt="unmute" />
                : <img className="video-player-mute-button" src={speaker}    onClick={() => handleMute(true)}  alt="mute"   />
            }
        </div>
    );
}

export default VideoPlayer;

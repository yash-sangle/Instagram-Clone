import React, { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ADD_POST } from "./redux/features/posts/postsSlice";

const API_KEY = "deepfake_detection_2024_secure_key";
const API_BASE = "http://localhost:5000";

function UploadModal({ onClose }) {
    const dispatch = useDispatch();
    const user = useSelector((s) => s.auth.user);
    const [stage, setStage] = useState("idle");
    const [progress, setProgress] = useState(0);
    const [errorMsg, setErrorMsg] = useState("");
    const fileInputRef = useRef();
    const pollRef = useRef(null);
    const playableUrlRef = useRef(null);
    const filePickedRef = useRef(false);

    useEffect(() => {
        const t = setTimeout(() => {
            fileInputRef.current && fileInputRef.current.click();
        }, 100);
        return () => clearTimeout(t);
    }, []);

    const pollStatus = (jobId) => {
        pollRef.current = setInterval(async () => {
            try {
                const res = await fetch(`${API_BASE}/api/status/${jobId}`, {
                    headers: { "X-API-Key": API_KEY }
                });
                const data = await res.json();

                if (data.status === "completed") {
                    clearInterval(pollRef.current);
                    setProgress(100);
                    dispatch(ADD_POST({
                        id: jobId,
                        videoUrl: playableUrlRef.current,
                        isDeepfake: data.verdict === "FAKE",
                        username: user.userName || "demo",
                        profilePicture: user.ppLink || "",
                        uploadedAt: new Date().toISOString()
                    }));
                    setTimeout(onClose, 800);
                } else if (data.status === "error") {
                    clearInterval(pollRef.current);
                    setErrorMsg(data.error_message || "Processing failed.");
                    setStage("error");
                } else {
                    const apiProgress = data.progress || 0;
                    setProgress(50 + Math.round(apiProgress * 0.45));
                }
            } catch {
                clearInterval(pollRef.current);
                setErrorMsg("Could not reach the server.");
                setStage("error");
            }
        }, 2000);
    };

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) { onClose(); return; }
        filePickedRef.current = true;
        setStage("uploading");
        setProgress(5);

        // Use raw blob URL — VideoPlayer handles poster generation
        playableUrlRef.current = URL.createObjectURL(file);
        setProgress(10);

        // Upload original file to API for deepfake analysis
        const formData = new FormData();
        formData.append("video", file);
        formData.append("mode", "analyze");

        try {
            const res = await fetch(`${API_BASE}/api/upload`, {
                method: "POST",
                headers: { "X-API-Key": API_KEY },
                body: formData
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Upload failed");
            setProgress(50);
            pollStatus(data.job_id);
        } catch (err) {
            setErrorMsg(err.message || "Upload failed. Is the server running?");
            setStage("error");
        }
    };

    const handleBodyFocus = () => {
        setTimeout(() => {
            if (!filePickedRef.current) onClose();
        }, 400);
        document.body.removeEventListener("focus", handleBodyFocus, true);
    };

    const handleInputClick = () => {
        document.body.addEventListener("focus", handleBodyFocus, true);
    };

    const handleDismiss = () => {
        if (pollRef.current) clearInterval(pollRef.current);
        onClose();
    };

    return (
        <>
            <input
                ref={fileInputRef}
                type="file"
                accept="video/*,.mkv,.avi,.mov,.mp4,.webm"
                style={{ display: "none" }}
                onChange={handleFileChange}
                onClick={handleInputClick}
            />

            {stage === "uploading" && (
                <div style={s.barContainer}>
                    <div style={s.barWrap}>
                        <div style={s.track}>
                            <div style={{
                                ...s.fill,
                                width: `${progress}%`,
                                transition: progress <= 5 ? "none" : "width 0.7s ease"
                            }} />
                        </div>
                        <span style={s.label}>Posting...</span>
                    </div>
                </div>
            )}

            {stage === "error" && (
                <div style={s.barContainer}>
                    <div style={s.barWrap}>
                        <span style={{ ...s.label, color: "#e74c3c" }}>⚠ {errorMsg}</span>
                        <button style={s.dismissBtn} onClick={handleDismiss}>✕</button>
                    </div>
                </div>
            )}
        </>
    );
}

const s = {
    barContainer: {
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 9999,
        pointerEvents: "none"
    },
    barWrap: {
        width: "100%",
        background: "#fff",
        borderBottom: "1px solid #efefef",
        padding: "8px 20px 10px",
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        boxShadow: "0 1px 8px rgba(0,0,0,0.08)",
        pointerEvents: "all"
    },
    track: {
        width: "100%", height: "3px",
        background: "#efefef",
        borderRadius: "2px", overflow: "hidden"
    },
    fill: {
        height: "100%", borderRadius: "2px",
        background: "linear-gradient(90deg, #833ab4, #fd1d1d, #fcb045)"
    },
    label: { fontSize: "13px", fontWeight: "500", color: "#262626", margin: 0 },
    dismissBtn: {
        alignSelf: "flex-end", background: "none", border: "none",
        cursor: "pointer", fontSize: "14px", color: "#888",
        padding: 0, pointerEvents: "all"
    }
};

export default UploadModal;

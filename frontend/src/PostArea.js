import React from 'react';
import { useSelector } from "react-redux";
import PostElement from "./PostElement";
import test_pp_icon from "./photos/1.jpg";
import test_post_video
    from "./posts/beautiful-nature-view-status-video-with-song-natureshort-shorts-854-ytshorts.savetube.me.mp4";
import default_pp from "./photos/default_pp.png";

function PostArea() {
    const uploadedPosts = useSelector((s) => s.posts.items);

    return (
        <div>
            {uploadedPosts.map((post) => (
                <PostElement
                    key={post.id}
                    mediaType="video"
                    media={post.videoUrl}
                    videoMime={post.videoMime || ""}
                    profilePicture={post.profilePicture || default_pp}
                    username={post.username}
                    time="just now"
                    likeCount={0}
                    explanation=""
                    isDeepfake={post.isDeepfake}
                />
            ))}
            <PostElement media={test_pp_icon} likeCount="10" profilePicture={test_pp_icon} time="6s" username="yavuzyigitmuhammetali" explanation="explanation..."/>
            <PostElement mediaType="video" media={test_post_video} likeCount="10" profilePicture={test_pp_icon} time="6s" username="yavuzyigitmuhammetali" explanation="explanation..."/>
        </div>
    );
}

export default PostArea;

import { useState } from "react";
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
} from "lucide-react";

import CommentSection from "./CommentSection";

function Post({ post }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes || 0);

  const toggleLike = () => {
    setLiked(!liked);
    setLikes((prev) => prev + (liked ? -1 : 1));
  };

  return (
    <article className="post-card">
      <div className="post-header">
        <img src={post.avatar} alt={post.username} />

        <div>
          <strong>{post.username}</strong>
          <p>{post.location}</p>
        </div>

        <MoreHorizontal className="post-more" />
      </div>

      {post.media?.type.startsWith("image/") ? (
        <img className="post-image" src={post.media.dataUrl} alt={post.media.name || "Post upload"} />
      ) : post.media?.type.startsWith("video/") ? (
        <video className="post-image post-video" src={post.media.dataUrl} controls />
      ) : post.media ? (
        <a className="post-file-link" href={post.media.dataUrl} download={post.media.name}>
          Download {post.media.name}
        </a>
      ) : post.image ? (
        <img className="post-image" src={post.image} alt="Post" />
      ) : null}

      <div className="post-actions">
        <div className="action-left">
          <Heart
            onClick={toggleLike}
            fill={liked ? "red" : "none"}
            color={liked ? "red" : "currentColor"}
            className="clickable"
          />

          <MessageCircle />
          <Send />
        </div>

        <Bookmark />
      </div>

      <div className="post-content">
        <strong>{likes.toLocaleString()} likes</strong>

        <p>
          <strong>{post.username}</strong>{" "}
          {post.caption}
        </p>

        <small>View all comments</small>

        <CommentSection comments={post.comments} />
      </div>
    </article>
  );
}

export default Post;


import { useState } from "react";

function CommentSection({ comments = [] }) {
  const [commentList, setCommentList] = useState(comments);
  const [newComment, setNewComment] = useState("");

  const addComment = (e) => {
    e.preventDefault();

    if (!newComment.trim()) return;

    setCommentList([
      ...commentList,
      {
        id: Date.now(),
        username: "you",
        text: newComment,
      },
    ]);

    setNewComment("");
  };

  return (
    <div className="comment-section">
      {commentList.map((comment) => (
        <p key={comment.id}>
          <strong>{comment.username}</strong>{" "}
          {comment.text}
        </p>
      ))}

      <form onSubmit={addComment} className="comment-form">
        <input
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a comment..."
        />

        <button type="submit">Post</button>
      </form>
    </div>
  );
}

export default CommentSection;


import { useState } from "react";
import { X } from "lucide-react";

function CreatePost({ onClose, onPostCreated = () => {} }) {
  const [caption, setCaption] = useState("");
  const [media, setMedia] = useState(null);
  const [error, setError] = useState("");

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    setError("");
    setMedia(null);

    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setError("Choose a file smaller than 2 MB for local storage.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setMedia({
        dataUrl: reader.result,
        type: file.type || "application/octet-stream",
        name: file.name,
      });
    };
    reader.onerror = () => setError("Could not read that file. Please try another one.");
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newPost = {
      id: Date.now(),
      username: "You",
      avatar: "https://i.pravatar.cc/100?img=12",
      location: "India",
      caption,
      media,
      likes: 0,
      comments: [],
      createdAt: new Date().toISOString(),
    };

    let existingPosts = [];
    try {
      existingPosts = JSON.parse(localStorage.getItem("posts") || "[]");
    } catch {
      setError("Could not load saved posts. Clear the old post data and try again.");
      return;
    }

    try {
      localStorage.setItem("posts", JSON.stringify([newPost, ...existingPosts]));
    } catch {
      setError("Browser storage is full. Remove older posts or choose a smaller file.");
      return;
    }

    onPostCreated(newPost);
    onClose();
  };



  return (
    <div className="create-modal-overlay">
      <div className="create-modal">
        <div className="create-modal-header">
          <h2>Create new post</h2>

          <button type="button" className="close-create-modal" onClick={onClose} aria-label="Close create post dialog">
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <textarea
            placeholder="Write a caption..."
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            required
          />

          <label className="upload-file-control">
            <span>{media ? "Choose a different file" : "Upload image, video, or file"}</span>
            <input type="file" onChange={handleFileChange} />
          </label>

          {media && (
            <div className="media-preview">
              {media.type.startsWith("image/") ? (
                <img src={media.dataUrl} alt="Selected upload preview" className="post-preview" />
              ) : media.type.startsWith("video/") ? (
                <video src={media.dataUrl} controls className="post-preview" />
              ) : (
                <p className="file-preview">Selected file: {media.name}</p>
              )}
            </div>
          )}

          {error && <p className="upload-error" role="alert">{error}</p>}

          <button type="submit" className="share-post-btn">
            Share Post
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreatePost;

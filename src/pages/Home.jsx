
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Post from "../components/Post";

const initialPosts = [
  {
    id: 1,
    username: "priya_sharma",
    avatar: "https://i.pravatar.cc/100?img=47",
    location: "Goa, India",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900",
    caption: "Beautiful sunset vibes in Goa! 🌅",
    likes: 12400,
    comments: [],
  },
];

function Home() {
  const [posts, setPosts] = useState(() => {
    try {
      const savedPosts = JSON.parse(localStorage.getItem("posts") || "[]");
      return [...savedPosts, ...initialPosts];
    } catch {
      return initialPosts;
    }
  });
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <div className="feed-layout">
          <section className="feed">
            <div className="feed-heading">
              <h2>Welcome to MySocial!</h2>
            </div>

            <div className="post-feed">
              {posts.map((post) => (
                <Post key={post.id} post={post} />
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Home;

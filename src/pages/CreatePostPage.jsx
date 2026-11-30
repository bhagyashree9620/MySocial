import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import CreatePost from "../components/CreatPost";

function CreatePostPage() {
  const navigate = useNavigate();

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar />
        <CreatePost onClose={() => navigate("/")} />
      </main>
    </div>
  );
}

export default CreatePostPage;

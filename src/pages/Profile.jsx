
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  const username = user?.displayName || "Your Profile";
  const avatar =
    user?.photoURL || "https://i.pravatar.cc/150?img=12";

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <section className="profile-page">
          <div className="profile-header">
            <img src={avatar} alt="Profile" />

            <div>
              <h2>{username}</h2>
              <p>{user?.email}</p>

              <div className="profile-stats">
                <span><strong>0</strong> posts</span>
                <span><strong>0</strong> followers</span>
                <span><strong>0</strong> following</span>
              </div>

              <p>Welcome to my MySocial profile! 👋</p>
            </div>
          </div>

          <hr />

          <h3>My Posts</h3>

          <div className="empty-posts">
            <h2>No posts yet</h2>
            <p>Share your first photo with the world!</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Profile;

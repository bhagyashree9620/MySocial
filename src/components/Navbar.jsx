
import { Bell, Search } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user } = useAuth();

  return (
    <header className="navbar">
      <div className="mobile-logo">MySocial</div>

      <div className="search-box">
        <Search size={18} />
        <input placeholder="Search people..." />
      </div>

      <div className="nav-actions">
        <Bell size={22} />

        <img
          className="nav-avatar"
          src={
            user?.photoURL ||
            "https://i.pravatar.cc/100?img=12"
          }
          alt="Profile"
        />
      </div>
    </header>
  );
}

export default Navbar;

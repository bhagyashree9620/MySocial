
import { useState } from "react";
import { Bell, LogOut, Search, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="mobile-logo">MySocial</div>

      <div className="search-box">
        <Search size={18} />
        <input placeholder="Search people..." />
      </div>

      <div className="nav-actions">
        <Link className="navbar-notifications-link" to="/notifications" aria-label="Notifications">
          <Bell size={22} />
        </Link>

        <div className="navbar-profile-menu">
          <button
            className="navbar-profile-trigger"
            type="button"
            aria-label="Open profile menu"
            aria-expanded={profileMenuOpen}
            onClick={() => setProfileMenuOpen((open) => !open)}
          >
            <img
              className="nav-avatar"
              src={user?.photoURL || "https://i.pravatar.cc/100?img=12"}
              alt=""
            />
          </button>
          {profileMenuOpen && (
            <div className="navbar-profile-dropdown">
              <Link to="/profile/me" onClick={() => setProfileMenuOpen(false)}>
                <UserRound size={18} />
                <span>Profile</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  setProfileMenuOpen(false);
                  logout();
                }}
              >
                <LogOut size={18} />
                <span>Log out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;

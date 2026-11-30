
import { useState } from "react";
import {
  Home,
  Search,
  Compass,
  Film,
  MessageCircle,
  Heart,
  PlusSquare,
  User,
  Menu,
  LogOut,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Sidebar() {
  const { logout } = useAuth();
  const [moreOpen, setMoreOpen] = useState(false);
  const menuItems = [
    { name: "Home", icon: Home, path: "/" },
    { name: "Search", icon: Search, path: "/search" },
    { name: "Explore", icon: Compass, path: "/explore" },
    { name: "Reels", icon: Film, path: "/reels" },
    { name: "Messages", icon: MessageCircle, path: "/messages" },
    { name: "Notifications", icon: Heart, path: "/notifications" },
    { name: "Create", icon: PlusSquare, path: "/create" },
    { name: "Profile", icon: User, path: "/profile/me" },
  ];

  return (
    <aside className="sidebar">
      <h2 className="logo">MySocial</h2>

      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              <Icon size={23} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-more-wrap">
        <button
          className="sidebar-more"
          type="button"
          aria-expanded={moreOpen}
          onClick={() => setMoreOpen((open) => !open)}
        >
          <Menu size={23} />
          <span>More</span>
        </button>
        {moreOpen && (
          <div className="sidebar-more-menu">
            <NavLink to="/settings" onClick={() => setMoreOpen(false)}>
              <Settings size={20} />
              <span>Settings</span>
            </NavLink>
          </div>
        )}
      </div>

      <button className="sidebar-logout" type="button" onClick={logout}>
        <LogOut size={23} />
        <span>Log out</span>
      </button>
    </aside>
  );
}

export default Sidebar;

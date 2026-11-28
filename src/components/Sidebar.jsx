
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
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { name: "Home", icon: Home, path: "/" },
    { name: "Search", icon: Search, path: "/explore" },
    { name: "Explore", icon: Compass, path: "/explore" },
    { name: "Reels", icon: Film, path: "/explore" },
    { name: "Messages", icon: MessageCircle, path: "/explore" },
    { name: "Notifications", icon: Heart, path: "/explore" },
    { name: "Create", icon: PlusSquare, path: "/" },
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

      <div className="sidebar-bottom">
        <Menu size={23} />
        <span>More</span>
      </div>
    </aside>
  );
}

export default Sidebar;

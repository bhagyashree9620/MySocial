import { useState } from "react";
import { Bell, Heart, MessageCircle, UserMinus, UserPlus } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const notifications = [
  { id: 1, type: "follow", name: "Maya Kapoor", handle: "maya.kapoor", avatar: "https://i.pravatar.cc/100?img=49", text: "started following you", time: "2m", unread: true },
  { id: 2, type: "like", name: "Aarav Mehta", handle: "aarav.mehta", avatar: "https://i.pravatar.cc/100?img=11", text: "liked your post", postImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=120", time: "18m", unread: true },
  { id: 3, type: "comment", name: "Priya Sharma", handle: "priya_sharma", avatar: "https://i.pravatar.cc/100?img=47", text: "commented: “This is beautiful!”", postImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=120", time: "1h", unread: false },
  { id: 4, type: "unfollow", name: "Rohan Verma", handle: "rohan.verma", avatar: "https://i.pravatar.cc/100?img=13", text: "unfollowed you", time: "3h", unread: false },
  { id: 5, type: "follow", name: "Anika Rao", handle: "anika.rao", avatar: "https://i.pravatar.cc/100?img=45", text: "started following you", time: "1d", unread: false },
  { id: 6, type: "like", name: "Kabir Shah", handle: "kabir.shah", avatar: "https://i.pravatar.cc/100?img=12", text: "and 12 others liked your post", postImage: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=120", time: "2d", unread: false },
];

const filters = ["All", "Follows", "Likes", "Comments"];
const filterTypes = { Follows: ["follow", "unfollow"], Likes: ["like"], Comments: ["comment"] };

function NotificationIcon({ type }) {
  if (type === "follow") return <UserPlus size={16} />;
  if (type === "unfollow") return <UserMinus size={16} />;
  if (type === "like") return <Heart size={16} fill="currentColor" />;
  return <MessageCircle size={16} />;
}

function Notifications() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [followingBack, setFollowingBack] = useState(() => new Set());
  const visibleNotifications = notifications.filter(
    (item) => activeFilter === "All" || filterTypes[activeFilter].includes(item.type),
  );

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar />
        <section className="notifications-page">
          <div className="notifications-heading">
            <div className="notifications-title-icon"><Bell size={22} /></div>
            <div>
              <h1>Notifications</h1>
              <p>See what’s happening with your account.</p>
            </div>
          </div>

          <div className="notification-filters" role="tablist" aria-label="Filter notifications">
            {filters.map((filter) => (
              <button
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={activeFilter === filter ? "active" : ""}
                key={filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="notification-list">
            {visibleNotifications.map((item) => (
              <article className={`notification-item ${item.unread ? "unread" : ""}`} key={item.id}>
                <div className={`notification-type-icon ${item.type}`}>
                  <NotificationIcon type={item.type} />
                </div>
                <img className="notification-avatar" src={item.avatar} alt="" />
                <p className="notification-copy">
                  <strong>{item.name}</strong> <span>@{item.handle}</span> {item.text}
                  <small>{item.time}</small>
                </p>
                {item.postImage && <img className="notification-post-image" src={item.postImage} alt="Liked post" />}
                {item.type === "follow" && (
                  <button
                    type="button"
                    className={`notification-following ${followingBack.has(item.id) ? "is-following" : ""}`}
                    onClick={() => setFollowingBack((current) => {
                      const next = new Set(current);
                      if (next.has(item.id)) next.delete(item.id);
                      else next.add(item.id);
                      return next;
                    })}
                  >
                    {followingBack.has(item.id) ? "Following" : "Follow back"}
                  </button>
                )}
              </article>
            ))}
            {visibleNotifications.length === 0 && <p className="notifications-empty">No notifications in this category yet.</p>}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Notifications;

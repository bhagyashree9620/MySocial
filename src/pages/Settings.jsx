import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

const SETTINGS_KEY = "mysocial_settings";

function readSettings() {
  try {
    return JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");
  } catch {
    return {};
  }
}

function Settings() {
  const { user } = useAuth();
  const [preferences, setPreferences] = useState(() => ({
    privateAccount: false,
    notifications: true,
    darkMode: false,
    ...readSettings(),
  }));

  useEffect(() => {
    document.documentElement.dataset.theme = preferences.darkMode ? "dark" : "light";
  }, [preferences.darkMode]);

  const updatePreference = (key) => {
    setPreferences((current) => {
      const updated = { ...current, [key]: !current[key] };
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar />
        <section className="settings-page">
          <h1>Settings</h1>
          <p className="settings-intro">Manage your account and preferences.</p>

          <section className="settings-card">
            <h2>Account</h2>
            <div className="settings-account-row">
              <img src={user?.photoURL || "https://i.pravatar.cc/100?img=12"} alt="" />
              <div>
                <strong>{user?.displayName || "My account"}</strong>
                <span>{user?.email}</span>
              </div>
              <Link to="/profile/me">View profile</Link>
            </div>
          </section>

          <section className="settings-card">
            <h2>Theme</h2>
            <label className="settings-toggle-row">
              <span>
                <strong>Black background</strong>
                <small>Toggle between a black and white app background.</small>
              </span>
              <input
                type="checkbox"
                checked={preferences.darkMode}
                onChange={() => updatePreference("darkMode")}
              />
            </label>
          </section>

          <section className="settings-card">
            <h2>Preferences</h2>
            <label className="settings-toggle-row">
              <span>
                <strong>Private account</strong>
                <small>Only approved followers can see your posts.</small>
              </span>
              <input
                type="checkbox"
                checked={preferences.privateAccount}
                onChange={() => updatePreference("privateAccount")}
              />
            </label>
            <label className="settings-toggle-row">
              <span>
                <strong>Notifications</strong>
                <small>Allow notifications about activity on your account.</small>
              </span>
              <input
                type="checkbox"
                checked={preferences.notifications}
                onChange={() => updatePreference("notifications")}
              />
            </label>
          </section>
        </section>
      </main>
    </div>
  );
}

export default Settings;

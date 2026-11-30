import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);
const USERS_KEY = "mysocial_users";
const SESSION_KEY = "mysocial_user";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Local demo authentication. Supabase is intentionally not initialized here.
// This is for local UI development only; browser storage is not secure for real accounts.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    } catch {
      return null;
    }
  });

  const login = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!EMAIL_PATTERN.test(normalizedEmail) || !password) {
      throw new Error("Enter a valid email and password.");
    }

    let users;
    try {
      users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    } catch {
      users = [];
    }

    const account = users.find(
      (savedUser) =>
        savedUser.email === normalizedEmail && savedUser.password === password,
    );

    if (!account) {
      throw new Error("No matching local account. Sign up first or check your details.");
    }

    const signedInUser = {
      uid: account.uid,
      displayName: account.displayName,
      email: account.email,
      photoURL: account.photoURL,
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(signedInUser));
    setUser(signedInUser);
  };

  const register = (name, email, password) => {
    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedName) {
      throw new Error("Enter your name.");
    }
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      throw new Error("Enter a valid email address.");
    }
    if (password.length < 6) {
      throw new Error("Password must be at least 6 characters.");
    }

    let users;
    try {
      users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    } catch {
      users = [];
    }

    if (users.some((savedUser) => savedUser.email === normalizedEmail)) {
      throw new Error("An account with this email already exists on this device.");
    }

    const account = {
      uid: `local-${Date.now()}`,
      displayName: normalizedName,
      email: normalizedEmail,
      password,
      photoURL: "https://i.pravatar.cc/150?img=12",
    };
    users.push(account);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    const signedInUser = {
      uid: account.uid,
      displayName: account.displayName,
      email: account.email,
      photoURL: account.photoURL,
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(signedInUser));
    setUser(signedInUser);
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading: false, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

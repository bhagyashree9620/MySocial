
import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("mysocial_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (email, password) => {
    if (!email || !password) {
      throw new Error("Please enter email and password");
    }

    const demoUser = {
      uid: "local-user-1",
      displayName: email.split("@")[0],
      email,
      photoURL: "https://i.pravatar.cc/150?img=12",
    };

    localStorage.setItem("mysocial_user", JSON.stringify(demoUser));
    setUser(demoUser);
  };

  const register = (name, email, password) => {
    if (!name || !email || password.length < 6) {
      throw new Error("Enter valid details. Password must be at least 6 characters.");
    }

    const newUser = {
      uid: "local-user-1",
      displayName: name,
      email,
      photoURL: "https://i.pravatar.cc/150?img=12",
    };

    localStorage.setItem("mysocial_user", JSON.stringify(newUser));
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem("mysocial_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

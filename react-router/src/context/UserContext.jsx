import React, { createContext, useContext, useState, useEffect } from "react";

// 1️⃣ Create the Context
const UserContext = createContext(null);

// 2️⃣ Provider Component
export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);

  // Load users from localStorage on mount
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users"));
    if (storedUsers) setUsers(storedUsers);
  }, []);

  // Save users to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  // ✅ Add new user
  const addUser = (userData) => {
    const newUser = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      password: userData.password,
      role: userData.role || "passenger",
    };
    setUsers((prev) => [...prev, newUser]);
  };

  // ✏️ Update user
  const updateUser = (id, updatedData) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...updatedData } : u))
    );
  };

  // ❌ Delete user
  const deleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
    }
  };

  // 🔍 Get user by ID
  const getUserById = (id) => users.find((u) => u.id === id);

  return (
    <UserContext.Provider
      value={{ users, addUser, updateUser, deleteUser, getUserById }}
    >
      {children}
    </UserContext.Provider>
  );
};

// 3️⃣ Custom hook to consume context
export const useUsers = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUsers must be used within a UserProvider");
  }
  return context;
};

// ✅ Default export is optional, keeping it for clarity
export default UserContext;

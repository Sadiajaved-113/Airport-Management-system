import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Splash() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentUser) {
        navigate("/dashboard");
      } else {
        navigate("/login");
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [currentUser, navigate]);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-600 to-blue-400 text-white">
      <div className="animate-bounce text-6xl mb-6">✈️</div>
      <h1 className="text-3xl font-bold mb-2 tracking-wide">
        Airport Management System
      </h1>
      <p className="text-sm opacity-90">Powered by React + Context API</p>
      <div className="mt-8 w-32 h-1 bg-white rounded-full animate-pulse"></div>
    </div>
  );
}

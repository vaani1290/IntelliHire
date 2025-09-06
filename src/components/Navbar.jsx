// src/components/Navbar.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <header className="flex justify-end items-center px-10 py-6">
      <div className="space-x-4">
        <button
          onClick={() => navigate("/login")}
          className="px-5 py-2 text-gray-700 font-medium border border-gray-400 rounded-xl hover:bg-gray-100 transition"
        >
          Login
        </button>
        <button
          onClick={() => navigate("/login")}
          className="px-5 py-2 bg-blue-600 text-white font-medium rounded-xl shadow hover:bg-blue-700 transition"
        >
          Signup
        </button>
      </div>
    </header>
  );
};

export default Navbar;


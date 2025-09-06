// src/pages/Landing.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 via-white to-gray-100 text-center px-6">
      {/* Site Title */}
      <h1 className="text-6xl font-extrabold text-gray-900 mb-8 animate-fadeIn">
        IntelliHire
      </h1>

      {/* Description */}
      <div className="space-y-4 text-lg text-gray-700 max-w-2xl animate-fadeIn delay-100">
        <p>🚀 Upload your resume in seconds and let AI do the work.</p>
        <p>🛠 Build a professional profile tailored to your dream jobs.</p>
        <p>💼 Get smart job recommendations based on your skills & goals.</p>
        <p>🎯 Prepare for interviews with real-world questions & answers.</p>
      </div>

      {/* Quotes */}
      <div className="mt-8 italic text-gray-600 space-y-3 animate-fadeIn delay-200">
        <p>"Your career, supercharged with AI."</p>
        <p>"Opportunities don’t happen, you create them."</p>
      </div>

      {/* Continue Button */}
      <button
        onClick={() => navigate("/domain")}
        className="mt-12 px-10 py-4 text-lg font-semibold bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 hover:scale-105 transform transition animate-pulse"
      >
        Continue →
      </button>
    </div>
  );
};

export default Landing;




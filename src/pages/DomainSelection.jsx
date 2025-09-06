import React from "react";
import { useNavigate } from "react-router-dom";

export default function DomainSelection() {
  const navigate = useNavigate();

  const domains = [
    {
      id: 1,
      title: "📂 Resume Upload & Parsing",
      desc: "Upload and parse your resume to extract key skills.",
      route: "/resume",
      color: "from-blue-500 to-blue-600",
    },
    {
      id: 2,
      title: "👤 Profile Builder",
      desc: "Build your professional profile as an alternative to resume.",
      route: "/profile",
      color: "from-green-500 to-green-600",
    },
    {
      id: 3,
      title: "📊 Job Recommendation",
      desc: "Get smart job recommendations based on your skills.",
      route: "/jobs",
      color: "from-purple-500 to-purple-600",
    },
    {
      id: 4,
      title: "🎯 Interview Prep",
      desc: "Practice interview questions with AI guidance.",
      route: "/interview",
      color: "from-pink-500 to-pink-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      {/* ✅ Header */}
      <header className="bg-white shadow-md p-6 text-center">
        <h1 className="text-3xl font-bold text-gray-800">
          Choose Your <span className="text-blue-600">Domain</span>
        </h1>
        <p className="text-gray-600 mt-2">
          Select an option below to continue your journey 🚀
        </p>
      </header>

      {/* ✅ Domain Cards */}
      <main className="flex-grow max-w-6xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
        {domains.map((domain) => (
          <div
            key={domain.id}
            onClick={() => navigate(domain.route)}
            className={`cursor-pointer rounded-xl shadow-lg p-6 bg-gradient-to-r ${domain.color} text-white hover:scale-105 transform transition duration-300`}
          >
            <h2 className="text-xl font-bold mb-2">{domain.title}</h2>
            <p className="text-sm opacity-90">{domain.desc}</p>
          </div>
        ))}
      </main>

      {/* ✅ Continue Button */}
      <footer className="p-6 text-center">
        <button
          onClick={() => navigate("/jobs")}
          className="px-6 py-3 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600 shadow-md"
        >
          Continue →
        </button>
      </footer>
    </div>
  );
}


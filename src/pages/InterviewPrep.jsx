// src/pages/InterviewPrep.jsx
import React, { useState } from "react";

const InterviewPrep = () => {
  const [selectedDomain, setSelectedDomain] = useState("Software Engineering");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample Q&A for different domains
  const questions = {
    "Software Engineering": [
      {
        q: "What is the difference between an abstract class and an interface in Java?",
        a: "An abstract class can have both abstract and concrete methods, while an interface only has abstract methods (until Java 8, which introduced default methods)."
      },
      {
        q: "Explain time and space complexity of Merge Sort.",
        a: "Time complexity is O(n log n) and space complexity is O(n)."
      }
    ],
    "Data Science": [
      {
        q: "What is the difference between supervised and unsupervised learning?",
        a: "Supervised learning uses labeled data for training, while unsupervised learning finds hidden patterns in unlabeled data."
      },
      {
        q: "Explain overfitting in machine learning.",
        a: "Overfitting happens when a model performs well on training data but poorly on unseen data because it memorized rather than generalized."
      }
    ],
    "Cybersecurity": [
      {
        q: "What is the difference between symmetric and asymmetric encryption?",
        a: "Symmetric uses a single key for encryption/decryption, asymmetric uses public/private key pairs."
      },
      {
        q: "Explain the concept of a firewall.",
        a: "A firewall monitors and controls incoming/outgoing network traffic based on predetermined security rules."
      }
    ]
  };

  // Filter questions by search term
  const filteredQuestions = questions[selectedDomain].filter(
    (item) =>
      item.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.a.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Interview Preparation
      </h1>

      {/* Domain Selector */}
      <div className="mb-6 w-full max-w-md">
        <label className="block mb-2 font-medium text-gray-700">
          Select Your Domain:
        </label>
        <select
          value={selectedDomain}
          onChange={(e) => setSelectedDomain(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {Object.keys(questions).map((domain) => (
            <option key={domain} value={domain}>
              {domain}
            </option>
          ))}
        </select>
      </div>

      {/* Search Bar */}
      <div className="mb-6 w-full max-w-md">
        <input
          type="text"
          placeholder="🔍 Search questions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Questions Section */}
      <div className="w-full max-w-2xl bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          {selectedDomain} – Common Questions
        </h2>

        {filteredQuestions.length > 0 ? (
          <ul className="space-y-4">
            {filteredQuestions.map((item, idx) => (
              <li
                key={idx}
                className="p-4 border rounded-lg bg-gray-50 hover:bg-gray-100 transition"
              >
                <p className="font-medium text-gray-800">Q: {item.q}</p>
                <p className="text-gray-600 mt-2">A: {item.a}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">❌ No questions found for your search.</p>
        )}
      </div>
    </div>
  );
};

export default InterviewPrep;




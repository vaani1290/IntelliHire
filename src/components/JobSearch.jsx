import React, { useState } from "react";

export default function JobSearch({ setSearchedJobs }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // Dummy jobs
  const jobs = [
    { id: 1, title: "Frontend Developer", company: "Google", skills: ["React", "CSS", "JavaScript"] },
    { id: 2, title: "Backend Developer", company: "Microsoft", skills: ["Node.js", "Express", "MongoDB"] },
    { id: 3, title: "Data Scientist", company: "Amazon", skills: ["Python", "Machine Learning", "Pandas"] },
    { id: 4, title: "Full Stack Engineer", company: "Netflix", skills: ["React", "Node.js", "GraphQL"] },
  ];

  const handleSearch = () => {
    const filtered = jobs.filter(
      (job) =>
        job.title.toLowerCase().includes(query.toLowerCase()) ||
        job.skills.some((skill) => skill.toLowerCase().includes(query.toLowerCase()))
    );
    setResults(filtered);
    setSearchedJobs(filtered); // ✅ send results to App.jsx
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-blue-600 mb-4">🔍 Job Search</h2>
      <p className="text-gray-600 mb-6">Find jobs based on your skills and interests</p>

      {/* Input + Button */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter a skill (e.g. React, Python)..."
          className="flex-1 border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      {/* Results */}
      {results.length > 0 ? (
        <div className="grid gap-4">
          {results.map((job) => (
            <div key={job.id} className="border p-4 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-lg font-semibold">{job.title}</h3>
              <p className="text-gray-500">{job.company}</p>
              <p className="text-sm text-gray-600 mt-2">
                Skills: {job.skills.join(", ")}
              </p>
              <button className="mt-3 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600">
                Apply Now
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No jobs found. Try searching with a different skill.</p>
      )}
    </div>
  );
}

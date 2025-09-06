import React, { useState } from "react";

export default function App() {
  // Resume Upload
  const [resume, setResume] = useState(null);

  // Profile Builder
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    skills: "",
    experience: "",
  });

  // Job Recommendations (dummy)
  const [jobs] = useState([
    { id: 1, title: "Frontend Developer", company: "Google", skills: ["React", "CSS"] },
    { id: 2, title: "Backend Engineer", company: "Microsoft", skills: ["Node.js", "MongoDB"] },
    { id: 3, title: "Data Scientist", company: "Amazon", skills: ["Python", "ML", "Pandas"] },
  ]);

  // Interview Prep
  const [selectedOption, setSelectedOption] = useState("");

  return (
    <div className="min-h-screen bg-gray-50">
      {/*  Header */}
      <header className="bg-blue-600 text-white py-6 shadow-md">
        <h1 className="text-center text-3xl font-bold"> Job Recommender</h1>
        <p className="text-center text-lg mt-2">Find jobs, build profile & get interview-ready</p>
      </header>

      <main className="max-w-6xl mx-auto p-6 space-y-12">
        {/*  Resume Upload */}
        <section className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-blue-600 mb-4"> Resume Upload & Parsing</h2>
          <input
            type="file"
            onChange={(e) => setResume(e.target.files[0])}
            className="border p-2 rounded w-full"
          />
          {resume && (
            <div className="mt-4 p-4 border rounded bg-gray-50">
              <p><strong>File:</strong> {resume.name}</p>
              <p><strong>Size:</strong> {(resume.size / 1024).toFixed(2)} KB</p>
              <button
                className="mt-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
                onClick={() => alert("Parsing resume...")}
              >
                Parse Resume
              </button>
            </div>
          )}
        </section>

        {/*  Profile Builder */}
        <section className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-blue-600 mb-4"> Profile Builder</h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="border p-2 rounded"
            />
            <input
              type="email"
              placeholder="Email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className="border p-2 rounded"
            />
            <input
              type="text"
              placeholder="Skills (e.g. React, Python)"
              value={profile.skills}
              onChange={(e) => setProfile({ ...profile, skills: e.target.value })}
              className="border p-2 rounded"
            />
            <input
              type="text"
              placeholder="Experience (e.g. 2 years)"
              value={profile.experience}
              onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
              className="border p-2 rounded"
            />
          </form>
          <button
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            onClick={() => alert("Profile saved!")}
          >
            Save Profile
          </button>
        </section>

        {/*  Job Dashboard */}
        <section className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-blue-600 mb-4"> Job Recommendations</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {jobs.map((job) => (
              <div key={job.id} className="border p-4 rounded-lg shadow hover:shadow-lg transition">
                <h3 className="text-lg font-semibold">{job.title}</h3>
                <p className="text-gray-500">{job.company}</p>
                <p className="text-sm text-gray-600 mt-2">Skills: {job.skills.join(", ")}</p>
                <button className="mt-3 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </section>

        {/*  Interview Prep */}
        <section className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-blue-600 mb-4">🎯 Interview Prep</h2>

          {/* MCQ */}
          <div className="mb-6">
            <h3 className="font-semibold mb-2">Q1. Which language is best for web development?</h3>
            {["Python", "JavaScript", "C++", "Java"].map((option) => (
              <label key={option} className="block">
                <input
                  type="radio"
                  name="q1"
                  value={option}
                  checked={selectedOption === option}
                  onChange={(e) => setSelectedOption(e.target.value)}
                  className="mr-2"
                />
                {option}
              </label>
            ))}
            {selectedOption && (<p className="mt-2 text-sm text-gray-600">
                You selected: <strong>{selectedOption}</strong>
              </p>
            )}
          </div>

          {/* Coding Box */}
          <div>
            <h3 className="font-semibold mb-2">Q2. Write a function to reverse a string:</h3>
            <textarea
           rows={5}
           placeholder="Type your code here..."
           className="w-full border rounded-lg p-3 font-mono bg-gray-50"
></textarea>

            <button className="mt-3 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
              Run Code
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

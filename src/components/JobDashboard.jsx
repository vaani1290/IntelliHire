import React from "react";

export default function JobDashboard({ jobs }) {
  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-4">📊 Job Dashboard</h2>
      <p className="text-gray-600 mb-6">Here are your recommended jobs based on your search</p>

      {jobs && jobs.length > 0 ? (
        <div className="grid gap-4">
          {jobs.map((job) => (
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
        <p className="text-gray-500">No jobs available. Please search first.</p>
      )}
    </div>
  );
}

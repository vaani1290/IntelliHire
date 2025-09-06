import React from "react";

export default function JobCard({ job }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
      <h3 className="text-lg font-bold">{job.title}</h3>
      <p className="text-gray-600">{job.company} - {job.location}</p>
      <p className="text-sm text-green-600 mt-1">
        Skills Match: {job.skillsMatch}%
      </p>
      <div className="mt-3 flex gap-2">
        <button className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Apply
        </button>
        <button className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300">
          Why Recommended?
        </button>
      </div>
    </div>
  );
}

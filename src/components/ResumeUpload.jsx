import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ResumeUpload() {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) {
      alert("⚠️ Please upload a resume first");
      return;
    }
    alert("✅ Resume uploaded successfully!");
    navigate("/profile"); // go to Profile Builder
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-lg text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          📂 Resume Upload & Parsing
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-700 border rounded-lg cursor-pointer focus:outline-none"
          />
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md transition"
          >
            Upload & Continue
          </button>
        </form>
      </div>
    </div>
  );
}


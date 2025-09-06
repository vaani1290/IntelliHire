import { useNavigate } from "react-router-dom";

const jobs = [
  { id: 1, title: "Frontend Developer", company: "Google", location: "Bangalore" },
  { id: 2, title: "Backend Developer", company: "Amazon", location: "Hyderabad" },
  { id: 3, title: "AI Engineer", company: "OpenAI", location: "Remote" },
];

export default function JobRecommendation() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h2 className="text-3xl font-bold text-center mb-8">
        💼 Recommended Jobs
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {jobs.map((job) => (
          <div
            key={job.id}
            onClick={() => navigate("/interview")}
            className="cursor-pointer bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition"
          >
            <h3 className="text-xl font-semibold">{job.title}</h3>
            <p className="text-gray-600">{job.company}</p>
            <p className="text-gray-500">{job.location}</p>
          </div>
        ))}
      </div>
    </div>
  );
}


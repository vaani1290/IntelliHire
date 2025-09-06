// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import DomainSelection from "./pages/DomainSelection";
import ResumeUpload from "./components/ResumeUpload";
import ProfileBuilder from "./components/ProfileBuilder";
import JobRecommendation from "./pages/JobRecommendation";
import InterviewPrep from "./pages/InterviewPrep";

function App() {
  return (
    <Router>
      <Navbar /> {/* Global Navbar */}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/domain" element={<DomainSelection />} />
        <Route path="/resume" element={<ResumeUpload />} />
        <Route path="/profile" element={<ProfileBuilder />} />
        <Route path="/jobs" element={<JobRecommendation />} />
        <Route path="/interview" element={<InterviewPrep />} />
      </Routes>
    </Router>
  );
}

export default App;


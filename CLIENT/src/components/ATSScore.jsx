import React, { useState } from "react";
import api from "../configs/api";

const ATSScore = ({ resumeData }) => {
  const [score, setScore] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const calculateScore = async () => {
    try {
      setLoading(true);

      const { data } = await api.post("/api/ats/calculate-score", {
        name: resumeData.personal_info?.name,
        summary: resumeData.professional_summary,
        skills: resumeData.skills,
        experience: resumeData.experience,
        education: resumeData.education,
        projects: resumeData.project,
      });

       setScore(data.atsScore);
      setSuggestions(data.suggestions);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };


 return (
    <div className="p-4 border rounded-lg shadow-md bg-white mt-5">
      <h2 className="text-2xl font-bold mb-4">ATS Resume Score</h2>

      <button
        onClick={calculateScore}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        {loading ? "Calculating..." : "Check ATS Score"}
      </button>

      {score !== null && (
        <div className="mt-5">
          <h3 className="text-xl font-semibold">
            ATS Score: {score}/100
          </h3>

          <div className="mt-4">
            <h4 className="font-bold">Suggestions:</h4>
            <ul className="list-disc ml-5 mt-2">
              {suggestions.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
     );
};

export default ATSScore;

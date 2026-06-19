"use client";

import { useState } from "react";

type AnalysisResult = {
  score: number;
  found_skills: string[];
  missing_skills: string[];
  suggestions: string[];
};

export default function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async () => {
    if (!file) {
      alert("Please select a PDF first");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        "http://127.0.0.1:8000/extract",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      console.log(data);

      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Failed to analyze resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl font-bold mb-4">
        Resume Analyzer
      </h1>

      <p className="text-gray-400 mb-8">
        Upload your resume and receive AI-powered feedback.
      </p>

      <div className="border border-gray-800 rounded-xl p-8">
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => {
            if (e.target.files?.[0]) {
              setFile(e.target.files[0]);
            }
          }}
        />

        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="bg-blue-600 px-6 py-2 rounded-lg ml-4"
        >
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>

        {file && (
          <p className="mt-4 text-green-500">
            Selected: {file.name}
          </p>
        )}

        {result && (
          <div className="mt-10">
            {/* ATS Score */}
            <div className="text-center py-8">
              <h2 className="text-2xl font-bold">
                ATS Score
              </h2>

              <div className="text-6xl font-bold text-blue-500 mt-4">
                {result.score}
              </div>
            </div>

            {/* Skills Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">
                  Found Skills
                </h3>

                {result?.found_skills?.map((skill) => (
                  <p key={skill}>✅ {skill}</p>
                ))}
              </div>

              <div className="border rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">
                  Missing Skills
                </h3>

                {result?.missing_skills?.slice(0, 5).map((skill) => (
                  <p key={skill}>❌ {skill}</p>
                ))}
              </div>
            </div>

            {/* Suggestions */}
            <div className="border rounded-xl p-6 mt-6">
              <h3 className="text-xl font-bold mb-4">
                Suggestions
              </h3>

              {result?.suggestions?.length > 0 ? (
                <ul>
                  {result.suggestions.map(
                    (suggestion, index) => (
                      <li key={index}>
                        • {suggestion}
                      </li>
                    )
                  )}
                </ul>
              ) : (
                <p className="text-green-400">
                  Great resume! No suggestions found.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
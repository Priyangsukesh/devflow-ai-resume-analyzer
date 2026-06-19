"use client";
import {useState} from "react";
export default function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const handleAnalyze = async () => {
  if (!file) {
    alert("Please select a PDF first");
    return;
  }

  const formData = new FormData();
  formData.append("resume", file);

  const response = await fetch("/api/resume", {
    method: "POST",
    body: formData,
  });

  const data = await response.json();
  console.log(data);

setResult(data);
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
  className="bg-blue-600 px-6 py-2 rounded-lg"
>
  Analyze Resume
</button>
        {file && (
  <p className="mt-4 text-green-500">
    Selected: {file.name}
  </p>
)}
{result && (
  <div className="mt-8 border border-gray-800 rounded-xl p-6">

    <h2 className="text-2xl font-bold mb-4">
      ATS Score
    </h2>

    <p className="text-4xl text-blue-500 mb-6">
      {result.score}
    </p>

    <h3 className="text-xl font-semibold mb-3">
      Found Skills
    </h3>

    <ul className="mb-6">
      {result?.foundSkills?.map(
        (skill: string, index: number) => (
          <li key={index}>
            ✓ {skill}
          </li>
        )
      )}
    </ul>

    <h3 className="text-xl font-semibold mb-3">
      Suggestions
    </h3>

    <ul>
      {result?.suggestions?.map(
        (suggestion: string, index: number) => (
          <li key={index}>
            • {suggestion}
          </li>
        )
      )}
    </ul>

  </div>
)}
      </div>

    </main>
  );
}
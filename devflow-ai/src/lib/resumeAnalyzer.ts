const skills = [
  "Python",
  "Java",
  "C++",
  "SQL",
  "React",
  "Next.js",
  "Machine Learning",
  "Deep Learning",
  "PyTorch",
  "TensorFlow",
  "Docker",
  "Git",
  "Tableau",
  "Pandas",
];

export function analyzeResume(text: string) {
  const foundSkills = skills.filter((skill) =>
    text.toLowerCase().includes(skill.toLowerCase())
  );

  const missingSkills = skills.filter(
    (skill) => !foundSkills.includes(skill)
  );

  let score = 0;

score += foundSkills.length * 8;

if (foundSkills.includes("Git")) score += 5;
if (foundSkills.includes("SQL")) score += 5;
if (foundSkills.includes("Docker")) score += 5;

score = Math.min(score, 100);
  const suggestions = [];

  if (foundSkills.length < 5) {
    suggestions.push(
      "Add more technical skills relevant to your target role."
    );
  }

  if (!foundSkills.includes("Git")) {
    suggestions.push(
      "Mention version control experience with Git."
    );
  }

  if (!foundSkills.includes("SQL")) {
    suggestions.push(
      "Consider adding database skills such as SQL."
    );
  }

  return {
    score,
    foundSkills,
    missingSkills,
    suggestions,
  };
}
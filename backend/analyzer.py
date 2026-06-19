SKILLS = [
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
]


def analyze_resume(text: str):
    found_skills = []

    for skill in SKILLS:
        if skill.lower() in text.lower():
            found_skills.append(skill)

    missing_skills = [
        skill
        for skill in SKILLS
        if skill not in found_skills
    ]

    score = len(found_skills) * 8

    if "Git" in found_skills:
        score += 5

    if "SQL" in found_skills:
        score += 5

    if "Docker" in found_skills:
        score += 5

    score = min(score, 100)

    suggestions = []

    if len(found_skills) < 5:
        suggestions.append(
            "Add more technical skills."
        )

    if "Git" not in found_skills:
        suggestions.append(
            "Mention Git experience."
        )

    if "SQL" not in found_skills:
        suggestions.append(
            "Mention SQL experience."
        )

    return {
        "score": score,
        "found_skills": found_skills,
        "missing_skills": missing_skills,
        "suggestions": suggestions,
    }
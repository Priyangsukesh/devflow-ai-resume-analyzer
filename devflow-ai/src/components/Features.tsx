import FeatureCard from "./FeatureCard";
export default function Features() {
  const features = [
    {
      title: "AI Resume Analyzer",
      description:
        "Get detailed ATS feedback and improve your resume instantly.",
    },
    {
      title: "Career Roadmaps",
      description:
        "Generate personalized learning paths for your dream role.",
    },
    {
      title: "Mock Interviews",
      description:
        "Practice with AI-generated technical and HR interviews.",
    },
    {
      title: "DSA Tracker",
      description:
        "Track coding progress and stay consistent every day.",
    },
    {
      title: "Productivity Tools",
      description:
        "Boost your coding efficiency with AI-powered tools.",
    },
  ];

  return (
    <section className="py-24 px-8">
      <h2 className="text-4xl font-bold text-center mb-12">
        Features
      </h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
  {features.map((feature, index) => (
  <FeatureCard
    key={index}
    title={feature.title}
    description={feature.description}
  />
))}
      </div>
    </section>
  );
}
export default function Stats() {
  const stats = [
    { number: "10K+", label: "Users" },
    { number: "50K+", label: "Resumes Reviewed" },
    { number: "95%", label: "Interview Success" },
  ];

  return (
    <section className="py-16">
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 text-center">

        {stats.map((stat, index) => (
          <div key={index}>
            <h2 className="text-4xl font-bold text-blue-500">
              {stat.number}
            </h2>

            <p className="text-gray-400 mt-2">
              {stat.label}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}
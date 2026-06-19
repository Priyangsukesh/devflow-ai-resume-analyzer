import DashboardCard from "../../components/DashboardCard";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-4">
        Dashboard
      </h1>

      <p className="text-gray-400 mb-10">
        Welcome back to DevFlow AI.
      </p>

      <div className="grid md:grid-cols-3 gap-6">

   <DashboardCard
  title="Resume Analyzer"
  description="Analyze and improve your resume."
  href="/dashboard/resume"
/>

        <DashboardCard
          title="Roadmap Generator"
          description="Generate personalized learning paths."
          href="#"
        />

        <DashboardCard
          title="Interview Coach"
          description="Practice technical interviews."
          href="#"
        />

      </div>

    </main>
  );
}
import Link from "next/link";

type DashboardCardProps = {
  title: string;
  description: string;
  href: string;
};

export default function DashboardCard({
  title,
  description,
  href,
}: DashboardCardProps) {
  return (
    <Link href={href}>
      <div className="border border-gray-800 rounded-2xl p-6 hover:border-blue-500 transition cursor-pointer">

        <h2 className="text-2xl font-semibold mb-3">
          {title}
        </h2>

        <p className="text-gray-400">
          {description}
        </p>

      </div>
    </Link>
  );
}
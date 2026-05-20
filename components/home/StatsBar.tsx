const stats = [
  { value: "42M+", label: "Jobs Automated Since 2030" },
  { value: "2.3M", label: "Workers Reskilled via ReSkill" },
  { value: "340K", label: "Placed in New Careers" },
  { value: "91%", label: "Satisfaction Rate" },
];

export default function StatsBar() {
  return (
    <section className="bg-surface-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center lg:text-left">
              <p className="text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-surface-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

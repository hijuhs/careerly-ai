const clusters = [
  { title: "AI & Data", count: "86 careers" },
  { title: "Software & Technology", count: "142 careers" },
  { title: "Engineering", count: "98 careers" },
  { title: "Cybersecurity", count: "54 careers" },
  { title: "Product & Management", count: "73 careers" },
  { title: "Finance", count: "67 careers" },
  { title: "Business", count: "89 careers" },
  { title: "Marketing", count: "61 careers" },
  { title: "Design", count: "48 careers" },
  { title: "Healthcare", count: "112 careers" },
  { title: "Law", count: "39 careers" },
  { title: "Education", count: "76 careers" },
];

export default function ExploreClusters() {
  return (
    <section id="explore" className="py-16 px-4 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold uppercase">
          Explore
        </span>
        <h2 className="mt-3 text-3xl font-bold text-gray-900">
          21 Career Clusters, Endless Possibilities
        </h2>
        <p className="mt-2 text-gray-600 text-sm sm:text-base">
          Find your field across our intelligently organized career universe.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {clusters.map((item) => (
          <div
            key={item.title}
            className="bg-white p-5 rounded-xl border border-gray-200 hover:border-blue-500 transition"
          >
            <h3 className="text-base font-semibold text-gray-900">
              {item.title}
            </h3>
            <p className="text-xs text-gray-500 mt-1">{item.count}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
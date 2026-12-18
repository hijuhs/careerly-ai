const scores = [
  { label: "Interest", value: "92%" },
  { label: "Aptitude", value: "88%" },
  { label: "Ability", value: "79%" },
  { label: "Motivation", value: "91%" },
];

const matches = [
  { rank: 1, title: "Software Engineer", match: "92%" },
  { rank: 2, title: "Data Analyst", match: "84%" },
  { rank: 3, title: "Product Manager", match: "74%" },
];

export default function CareerDashboard() {
  return (
    <section className="px-4 max-w-5xl mx-auto pb-16">
      <div className="bg-white rounded-2xl border border-gray-200 border-t-4 border-t-blue-600 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
          <div>
            <p className="text-xs font-bold uppercase text-blue-600">
              Career Intelligence
            </p>
            <h2 className="text-xl font-bold text-gray-900">
              Your Career Match
            </h2>
          </div>

          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold">
            AI Copilot Active
          </span>
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {scores.map((item) => (
            <div
              key={item.label}
              className="p-4 rounded-xl bg-gray-50 border border-gray-200"
            >
              <p className="text-xs text-gray-500">{item.label}</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">{item.value}</p>
            </div>
          ))}
        </div>

        
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-xs font-bold uppercase text-gray-500 mb-4">
            Top Career Matches
          </p>

          <div className="space-y-3">
            {matches.map((item) => (
              <div
                key={item.rank}
                className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-200"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">
                    {item.rank}
                  </span>
                  <span className="text-sm font-medium text-gray-800">
                    {item.title}
                  </span>
                </div>
                <span className="text-sm font-bold text-blue-600">
                  {item.match}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
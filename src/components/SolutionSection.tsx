const solutions = [
  {
    no: "1",
    title: "Multi-Dimensional Assessment",
    desc: "Interest, personality, aptitude, ability, and motivation — measured together.",
  },
  {
    no: "2",
    title: "Personalized Career Matching",
    desc: "AI matches you to careers that fit who you actually are.",
  },
  {
    no: "3",
    title: "Practical Roadmaps",
    desc: "Step-by-step plans from where you are to where you want to be.",
  },
  {
    no: "4",
    title: "AI Career Copilot",
    desc: "Always-on guidance that answers your career questions instantly.",
  },
];

export default function SolutionSection() {
  return (
    <section className="py-16 px-4 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold uppercase">
          The Solution
        </span>
        <h2 className="mt-3 text-3xl font-bold text-gray-900">
          Clarity Through Science-Informed Guidance
        </h2>
        <p className="mt-2 text-gray-600 text-sm sm:text-base">
          Careerly AI combines psychometrics, aptitude analysis, and AI to turn
          self-discovery into a clear, personalized action plan.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {solutions.map((item) => (
          <div
            key={item.title}
            className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm"
          >
            <span className="inline-block px-2.5 py-1 rounded-md bg-blue-600 text-white text-xs font-bold mb-3">
              {item.no}
            </span>
            <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
            <p className="mt-2 text-sm text-gray-600">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
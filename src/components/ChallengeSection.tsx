const challenges = [
  {
    no: "1",
    title: "No Clear Direction",
    desc: "Endless options, no framework to decide what truly fits you.",
  },
  {
    no: "2",
    title: "External Pressure",
    desc: "Family, peers, and society push you toward paths that aren't yours.",
  },
  {
    no: "3",
    title: "Information Overload",
    desc: "Too much advice, too little clarity on what actually matters.",
  },
  {
    no: "4",
    title: "Costly Misalignment",
    desc: "Wrong choices lead to years of dissatisfaction and rework.",
  },
];

export default function ChallengeSection() {
  return (
    <section className="py-16 px-4 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold uppercase">
          The Challenge
        </span>
        <h2 className="mt-3 text-3xl font-bold text-gray-900">
          Career Confusion Is Everywhere
        </h2>
        <p className="mt-2 text-gray-600 text-sm sm:text-base">
          Most people choose careers based on guesswork, pressure, or limited
          information. The result? Misalignment, burnout, and wasted potential.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {challenges.map((item) => (
          <div
            key={item.title}
            className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm"
          >
            <span className="inline-block px-2.5 py-1 rounded-md bg-blue-50 text-blue-600 text-xs font-bold mb-3">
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
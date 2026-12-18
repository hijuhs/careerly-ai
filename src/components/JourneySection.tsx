const steps = [
  {
    step: 1,
    title: "Self Discovery",
    desc: "Understand your interests, personality, and motivations through guided reflection.",
  },
  {
    step: 2,
    title: "Assessment",
    desc: "Complete a science-informed multi-dimensional assessment.",
  },
  {
    step: 3,
    title: "Career Match",
    desc: "Get matched to careers that align with your unique profile.",
  },
  {
    step: 4,
    title: "Roadmap & Action",
    desc: "Receive a personalized roadmap and start building your future.",
  },
];

export default function JourneySection() {
  return (
    <section id="journey" className="py-16 px-4 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold uppercase">
          The Journey
        </span>
        <h2 className="mt-3 text-3xl font-bold text-gray-900">
          From Confusion to Clarity in 4 Steps
        </h2>
        <p className="mt-2 text-gray-600 text-sm sm:text-base">
          A guided path that meets you wherever you are.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {steps.map((item) => (
          <div
            key={item.step}
            className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm"
          >
            <div className="w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center mb-3">
              {item.step}
            </div>
            <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
            <p className="mt-2 text-sm text-gray-600">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
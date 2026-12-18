const faqs = [
  {
    q: "How long does the assessment take?",
    a: "The full assessment takes about 25–35 minutes. You can pause and resume anytime — your progress is saved automatically.",
  },
  {
    q: "Is the career matching really personalized?",
    a: "Yes. We measure six dimensions — interest, personality, learning style, aptitude, ability, and motivation — and match you against 1,200+ careers.",
  },
  {
    q: "Can I talk to a real mentor?",
    a: "Absolutely. You can book 1:1 sessions with experienced mentors across industries, included in our Accelerator and Catalyst programs.",
  },
  {
    q: "What if I'm already working but want to switch careers?",
    a: "Our programs are designed for all stages. The Accelerator and Catalyst programs are built specifically for career switchers.",
  },
];

export default function FaqSection() {
  return (
    <section className="py-16 px-4 max-w-3xl mx-auto">
      <div className="text-center mb-10">
        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
          Questions
        </span>
        <h2 className="mt-3 text-3xl font-bold text-gray-900">
          Frequently Asked Questions
        </h2>
        <p className="mt-2 text-gray-600 text-sm sm:text-base">
          Everything you need to know before you begin.
        </p>
      </div>

      <div className="space-y-3">
        {faqs.map((item) => (
          <details
            key={item.q}
            className="group bg-white rounded-xl border border-gray-200 overflow-hidden"
          >
            <summary className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold cursor-pointer list-none">
              <span>{item.q}</span>
              <span className="text-gray-500 text-base group-open:hidden">+</span>
              <span className="text-gray-500 text-base hidden group-open:inline">-</span>
            </summary>

            <div className="px-5 pb-4 pt-2 text-sm text-gray-600 border-t border-gray-100">
              {item.a}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
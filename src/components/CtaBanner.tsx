export default function CtaBanner() {
  return (
    <section className="px-4 max-w-6xl mx-auto pb-16">
      <div className="rounded-2xl bg-blue-600 px-6 py-12 text-center text-white">
        <h2 className="text-2xl sm:text-3xl font-bold max-w-xl mx-auto">
          Turn Career Confusion Into a Clear Action Plan
        </h2>
        <p className="mt-3 text-sm text-blue-100 max-w-lg mx-auto">
          Your true north is one assessment away. Start today and build a future
          that fits you.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#programs"
            className="px-5 py-3 rounded-lg bg-white text-blue-700 font-semibold text-sm hover:bg-gray-100"
          >
            Start Your Assessment →
          </a>

          <a
            href="#contact"
            className="px-5 py-3 rounded-lg border border-white text-white font-medium text-sm hover:bg-blue-700"
          >
            Talk to an Expert
          </a>
        </div>
      </div>
    </section>
  );
}
export default function Home() {
  return (
    <section id="home" className="py-14 px-4 max-w-6xl mx-auto">
      <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold mb-4">
        AI-Powered Career Guidance
      </span>

      <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 max-w-2xl leading-tight">
        Find Your <span className="text-blue-600">True North.</span>
      </h1>

      <p className="mt-4 text-lg font-semibold text-gray-800 max-w-2xl">
        Science-Informed Career Clarity for the Modern World.
      </p>

      <p className="mt-3 text-base text-gray-600 max-w-2xl">
        Transform confusion into confidence. Discover careers that match your
        interests, personality, abilities and motivations — then turn that
        discovery into a practical roadmap.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href="#programs"
          className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium text-sm hover:bg-blue-700"
        >
          Start Your Assessment →
        </a>

        <a
          href="#contact"
          className="px-5 py-3 rounded-lg bg-white border border-gray-300 text-gray-700 font-medium text-sm hover:bg-gray-50"
        >
          Schedule a Free Guidance Call
        </a>
      </div>

      <div className="mt-12 grid grid-cols-3 gap-6 max-w-md pt-6 border-t border-gray-200">
        <div>
          <p className="text-2xl font-bold text-gray-900">1,200+</p>
          <p className="text-xs text-gray-500 mt-1">Careers Mapped</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-gray-900">15K+</p>
          <p className="text-xs text-gray-500 mt-1">Guidance Sessions</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-gray-900">94%</p>
          <p className="text-xs text-gray-500 mt-1">Match Accuracy</p>
        </div>
      </div>
    </section>
  );
}
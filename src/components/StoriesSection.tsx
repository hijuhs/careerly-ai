const stories = [
  {
    initial: "A",
    name: "Aditi K.",
    role: "Now a UX Designer",
    quote:
      "I was lost between engineering and design. The assessment showed me where I truly fit. Six months later, I'm a UX designer and loving it.",
  },
  {
    initial: "V",
    name: "Vikram S.",
    role: "Career Switcher",
    quote:
      "The roadmap was a game-changer. It broke a scary transition into clear, doable steps. I switched from sales to data analytics confidently.",
  },
  {
    initial: "M",
    name: "Meera J.",
    role: "Class 12 Student",
    quote:
      "I had no idea what to study. Careerly AI matched me with careers I'd never considered but that fit me perfectly. My parents and I finally agree.",
  },
];

export default function StoriesSection() {
  return (
    <section className="py-16 px-4 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold uppercase">
          Stories
        </span>
        <h2 className="mt-3 text-3xl font-bold text-gray-900">
          Real People, Real Clarity
        </h2>
        <p className="mt-2 text-gray-600 text-sm sm:text-base">
          Thousands have found their true north with Careerly AI.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stories.map((story) => (
          <div
            key={story.name}
            className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <p className="text-2xl font-bold text-blue-200 mb-2">“</p>
              <p className="text-sm text-gray-600 leading-relaxed">
                {story.quote}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                  {story.initial}
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-900">{story.name}</p>
                  <p className="text-[11px] text-gray-500">{story.role}</p>
                </div>
              </div>

              <span className="text-xs text-amber-500">★★★★★</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
const plans = [
  {
    name: "Launchpad",
    subtitle: "Students & early explorers",
    price: "₹2,999",
    period: "/one-time",
    popular: false,
    features: [
      "Full career assessment",
      "Top 5 career matches",
      "Basic roadmap",
      "Email support",
    ],
  },
  {
    name: "Accelerator",
    subtitle: "Career switchers",
    price: "₹7,999",
    period: "/one-time",
    popular: true,
    features: [
      "Everything in Launchpad",
      "Detailed roadmap",
      "Skill gap analysis",
      "2 mentor sessions",
    ],
  },
  {
    name: "Catalyst",
    subtitle: "Serious career builders",
    price: "₹14,999",
    period: "/3 months",
    popular: false,
    features: [
      "Everything in Accelerator",
      "AI Copilot access",
      "Monthly mentor check-ins",
      "Priority support",
    ],
  },
  {
    name: "Executive Mentorship",
    subtitle: "Leaders & professionals",
    price: "Custom",
    period: "/tailored",
    popular: false,
    features: [
      "1:1 executive coaching",
      "Personalized strategy",
      "Network access",
      "Dedicated advisor",
    ],
  },
];

export default function ProgramsSection() {
  return (
    <section id="programs" className="py-16 px-4 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold uppercase">
          Programs
        </span>
        <h2 className="mt-3 text-3xl font-bold text-gray-900">
          Guidance for Every Stage of Your Journey
        </h2>
        <p className="mt-2 text-gray-600 text-sm sm:text-base">
          From first-time career seekers to executives in transition.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative bg-white p-6 rounded-xl border flex flex-col justify-between ${
              plan.popular
                ? "border-blue-600 shadow-md"
                : "border-gray-200 shadow-sm"
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-blue-600 text-white text-xs font-semibold">
                Most Popular
              </span>
            )}

            <div>
              <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{plan.subtitle}</p>

              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-3xl font-bold text-blue-600">
                  {plan.price}
                </span>
                <span className="text-xs text-gray-500">{plan.period}</span>
              </div>

              <ul className="mt-5 space-y-2.5">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#contact"
              className={`mt-6 w-full py-2.5 px-4 rounded-lg text-sm font-medium text-center block ${
                plan.popular
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-gray-100 text-gray-800 hover:bg-gray-200"
              }`}
            >
              Get Started →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
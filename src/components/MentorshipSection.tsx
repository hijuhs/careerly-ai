const mentors = [
  {
    initials: "DA",
    name: "Dr. Ananya Rao",
    role: "Career Psychologist",
    rating: "4.9",
    exp: "12 yrs",
    specialty: "Career transitions",
    price: "₹1,500",
  },
  {
    initials: "RM",
    name: "Rohan Mehta",
    role: "Senior Data Scientist",
    rating: "4.8",
    exp: "9 yrs",
    specialty: "AI & Data careers",
    price: "₹1,200",
  },
  {
    initials: "PS",
    name: "Priya Sharma",
    role: "Product Leader",
    rating: "4.9",
    exp: "11 yrs",
    specialty: "Product management",
    price: "₹1,800",
  },
  {
    initials: "KV",
    name: "Karan Verma",
    role: "Engineering Manager",
    rating: "4.7",
    exp: "14 yrs",
    specialty: "Tech leadership",
    price: "₹1,600",
  },
];

export default function MentorshipSection() {
  return (
    <section id="mentorship" className="py-16 px-4 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold uppercase">
          Mentorship
        </span>
        <h2 className="mt-3 text-3xl font-bold text-gray-900">
          Learn From People Who've Walked the Path
        </h2>
        <p className="mt-2 text-gray-600 text-sm sm:text-base">
          Book sessions with experienced mentors across industries.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mentors.map((mentor) => (
          <div
            key={mentor.name}
            className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-center"
          >
            <div className="w-14 h-14 mx-auto rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">
              {mentor.initials}
            </div>

            <h3 className="mt-3 text-lg font-bold text-gray-900">{mentor.name}</h3>
            <p className="text-xs text-gray-500">{mentor.role}</p>

            <div className="mt-2 flex items-center justify-center gap-2 text-xs">
              <span className="font-semibold text-gray-800">
                <span className="text-amber-500">★</span> {mentor.rating}
              </span>
              <span className="text-gray-400">• {mentor.exp}</span>
            </div>

            <p className="mt-2 text-xs font-medium text-blue-600">
              {mentor.specialty}
            </p>

            <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-base font-bold text-gray-900">
                  {mentor.price}
                </span>
                <span className="text-xs text-gray-500">/session</span>
              </div>

              <a
                href="#contact"
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                Book →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
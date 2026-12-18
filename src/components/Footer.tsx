export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-12 pb-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-gray-200">
          <div>
            <a href="#" className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold flex items-center justify-center">
                C
              </span>
              <span className="font-bold text-lg text-gray-900">
                Careerly AI
              </span>
            </a>

            <p className="mt-3 text-xs text-gray-500 leading-relaxed">
              Careerly AI turns career confusion into a clear, personalized
              action plan. Science-informed guidance for the modern world.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase text-gray-900 mb-3">
              Platform
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#programs" className="hover:text-blue-600">Assessment</a></li>
              <li><a href="#clusters" className="hover:text-blue-600">Career Explorer</a></li>
              <li><a href="#journey" className="hover:text-blue-600">Roadmaps</a></li>
              <li><a href="#solution" className="hover:text-blue-600">AI Copilot</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase text-gray-900 mb-3">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#challenge" className="hover:text-blue-600">About</a></li>
              <li><a href="#mentorship" className="hover:text-blue-600">Mentors</a></li>
              <li><a href="#programs" className="hover:text-blue-600">Services</a></li>
              <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase text-gray-900 mb-3">
              Legal
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-600">Terms of Service</a></li>
              <li><a href="#" className="hover:text-blue-600">Refund Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 Careerly AI. All rights reserved.</p>
          <p>Find Your True North. Build Your Future.</p>
        </div>
      </div>
    </footer>
  );
}
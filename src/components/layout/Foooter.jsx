export default function Footer() {
  return (
    <footer className="text-gray-600 bg-white border-t">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-wrap md:text-left text-center">
          {/* Columns */}
          {["Platform", "Resources", "Company"].map((title, idx) => (
            <div key={idx} className="lg:w-1/4 md:w-1/2 w-full px-4">
              <h2 className="font-semibold text-gray-900 tracking-wide text-sm mb-4">{title}</h2>

              <nav className="space-y-2">
                {["Courses", "Pricing", "Blog", "Help Center"].map((link, i) => (
                  <a key={i} href="#" className="block text-gray-500 hover:text-emerald-600 transition">
                    {link}
                  </a>
                ))}
              </nav>
            </div>
          ))}

          {/* Subscribe */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4 mt-8 md:mt-0">
            <h2 className="font-semibold text-gray-900 tracking-wide text-sm mb-4">Stay Updated</h2>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-gray-100 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500 text-gray-700 px-3 py-2 outline-none"
              />

              <button className="bg-emerald-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-emerald-700 transition">
                Subscribe
              </button>
            </div>

            <p className="text-gray-500 text-sm mt-3">Get new courses and updates.</p>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="bg-gray-50 border-t">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center">
          {/* Logo */}
          <div className="flex items-center text-gray-900">
            <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold">
              S
            </div>
            <span className="ml-3 text-xl font-semibold">SkillTrack</span>
          </div>

          <p className="text-sm text-gray-500 sm:ml-6 mt-4 sm:mt-0">© 2026 SkillTrack — All rights reserved</p>

          {/* Socials */}
          <div className="sm:ml-auto flex mt-4 sm:mt-0 space-x-3">
            {["FB", "TW", "IG", "IN"].map((s, i) => (
              <span
                key={i}
                className="text-gray-500 text-sm border px-3 py-1 rounded-md hover:bg-indigo-50 hover:text-indigo-600 transition cursor-pointer"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

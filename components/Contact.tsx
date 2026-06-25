export default function Footer() {
  return (
    <footer className="bg-[#07110d] text-gray-300 py-14">
      <div className="max-w-6xl mx-auto px-6">

        {/* Top Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-white text-2xl font-bold">Coderift</h2>
            <p className="text-xs text-gray-500 mt-2">
              Clean builds. Real results.
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-semibold mb-3">Products</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Custom web Apps</li>
              <li>Landing pages</li>
              <li>E-commerce websites</li>
              <li>Responsive Designs</li>
            </ul>
          </div>

          {/* Techstack */}
          <div>
            <h3 className="text-white font-semibold mb-3">Techstack</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>JavaScript</li>
              <li>TypeScript</li>
              <li>React</li>
              <li>Node.js</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-3">Services</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Consulting</li>
              <li>Integrations</li>
              <li>Custom Solutions</li>
              <li>Training</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-3">Company</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>About</li>
              <li>Services</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 border-t border-gray-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">

          <div>
            <h3 className="text-white font-semibold text-lg">Subscribe</h3>
            <p className="text-sm text-gray-500">
              Subscribe to our monthly newsletter for the latest updates and insights.
            </p>
          </div>

          <div className="flex w-full md:w-auto">
            <input
              type="email"
              placeholder="Email address"
              className="px-4 py-2 w-full md:w-72 rounded-l-full bg-[#0f1c17] border border-gray-700 outline-none text-sm"
            />
            <button className="bg-green-400 hover:bg-green-300 transition text-black px-6 py-2 rounded-r-full font-semibold">
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 border-t border-gray-800 pt-6 flex justify-center text-xs text-gray-600">
          <p>© 2026 Coderift. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}
function Navbar() {
  return (
    <nav className="bg-gray-900 text-white py-4 px-8 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        
        <h1 className="text-2xl font-bold">
          Coderift
        </h1>

        <ul className="flex gap-8 font-medium">
          <li>
            <a href="#home" className="hover:text-blue-400 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#About" className="hover:text-blue-400 transition">
              About
            </a>
          </li>

          <li>
            <a href="#Services" className="hover:text-blue-400 transition">
              Services
            </a>
          </li>

          <li>
            <a href="#Contact" className="hover:text-blue-400 transition">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
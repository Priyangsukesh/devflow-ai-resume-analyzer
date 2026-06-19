export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-5 border-b border-gray-800 sticky top-0 bg-black/80 backdrop-blur-sm">

      <h1 className="text-2xl font-bold">
        DevFlow AI
      </h1>

      <div className="flex gap-6 items-center">
        <a href="#" className="hover:text-blue-500 transition">
          Features
        </a>

        <a href="#" className="hover:text-blue-500 transition">
          Pricing
        </a>

        <a href="#" className="hover:text-blue-500 transition">
          About
        </a>

        <a href="#" className="hover:text-blue-500 transition">
          Contact
        </a>

        <button className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          Get Started
        </button>
      </div>
    </nav>
  );
}
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-slate-900 text-gray-100 shadow-lg sticky top-0 z-50">
      <div className="max-w-[1600px] mx-auto px-6 py-6 flex justify-between items-center">
        <h1 className="text-3xl md:text-4xl font-bold tracking-wide text-indigo-400">CareerPath.AI</h1>

        {/* Desktop */}
        <div className="hidden md:flex gap-8 text-lg md:text-xl">
          {["Home", "Dashboard", "Suggestions"].map((item) => (
            <Link
              key={item}
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              className="relative group"
            >
              {item}
              <span className="absolute left-0 -bottom-1 w-0 h-1 bg-indigo-400 transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* Mobile */}
        <button className="md:hidden text-2xl" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </div>

      {menuOpen && (
        <div className="flex flex-col md:hidden bg-slate-800 px-6 pb-6 gap-2 text-lg">
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link>
          <Link to="/chat" className="text-white hover:text-indigo-400 font-semibold px-4 py-2 rounded-lg transition duration-300" onClick={()=>setMenuOpen(false)}>Chat</Link>
          <Link to="/suggestions" onClick={() => setMenuOpen(false)}>Suggestions</Link>
        </div>
      )}
    </nav>
  );
}

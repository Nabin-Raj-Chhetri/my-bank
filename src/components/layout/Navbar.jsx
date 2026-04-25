import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useApp } from "../../context/AppContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { favorite } = useApp();
  // Bigger text + padding
  const base = "px-4 py-2 rounded-md text-base font-semibold transition";

  const active = "bg-emerald-600 text-white";
  const inactive = "text-gray-700 hover:bg-emerald-50";

  const linkClass = ({ isActive }) => `${base} ${isActive ? active : inactive}`;

  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        {/* Increased height */}
        <div className="flex items-center justify-between h-20">
          {/* Bigger logo */}
          <NavLink to="/" className="font-bold text-2xl text-emerald-600">
            SkillTrack
          </NavLink>
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-3">
            <NavLink to="/" className={linkClass}>
              Dashboard
            </NavLink>

            <NavLink to="/courses" className={linkClass}>
              My Courses
            </NavLink>

            <NavLink to="/progress" className={linkClass}>
              Progress
            </NavLink>

            <div className="w-px h-6 bg-gray-200 mx-2" />

            <NavLink to="/profile" className={linkClass}>
              Profile
            </NavLink>
          </nav>
          {favorite && <span>⭐ {favorite.title}</span>}

          {/* Mobile Toggle */}
          <button aria-label="Open" className="md:hidden p-2 text-2xl" onClick={() => setOpen(!open)}>
            {open ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden pb-4 space-y-2">
            <NavLink to="/" className={linkClass} onClick={() => setOpen(false)}>
              Dashboard
            </NavLink>

            <NavLink to="/courses" className={linkClass} onClick={() => setOpen(false)}>
              My Courses
            </NavLink>

            <NavLink to="/progress" className={linkClass} onClick={() => setOpen(false)}>
              Progress
            </NavLink>

            <NavLink to="/profile" className={linkClass} onClick={() => setOpen(false)}>
              Profile
            </NavLink>
          </div>
        )}
      </div>
    </header>
  );
}

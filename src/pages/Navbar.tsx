
import {
  BriefcaseBusiness,
  FolderKanban,
  House,
  Menu,
  Moon,
  Sun,
  UserRound,
  X
} from "lucide-react";

import { useState } from "react";
import type { NavLinkRenderProps } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";




function Navbar() {
  const { isDark, setTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  const linkClass = ({ isActive }: NavLinkRenderProps): string =>
    `group relative flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 ${
      isActive
        ? "bg-blue-600/10 text-blue-600 dark:bg-blue-400/10 dark:text-blue-400"
        : "text-slate-600 hover:bg-slate-100 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400"
    }`;

  const mobileLinkClass = ({ isActive }: NavLinkRenderProps) =>
    `flex items-center gap-3 p-3 rounded-lg transition-all ${
      isActive
        ? "text-blue-600 bg-blue-600/10 dark:text-blue-400 dark:bg-blue-400/10"
        : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
    }`;

  return (
    <header className="sticky top-0 z-50 px-4 py-3">
      <nav className="mx-auto max-w-6xl flex items-center justify-between rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-sm px-5 py-3">

        {/* Logo */}        
        <NavLink to="/" className="flex items-center">
          <svg
            viewBox="0 0 100 100"
            className="w-10 h-10"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M50 5 L90 27.5 L90 72.5 L50 95 L10 72.5 L10 27.5 Z"
              className="fill-blue-600 dark:fill-blue-500 transition-colors duration-200"
            />
            <text
              x="50"
              y="70"
              textAnchor="middle"
              fontSize="62"
              fontWeight="bold"
              fill="white"
              fontFamily="Arial, sans-serif"
            >
              J
            </text>
          </svg>
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2">

          {/* Home */}
          <NavLink to="/" end className={linkClass} aria-label="Home">
            <House size={20} />
            <span className="absolute top-full mt-2 px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 text-xs opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap pointer-events-none">
              Home
            </span>
          </NavLink>

          {/* Projects */}
          <NavLink to="/projects" className={linkClass} aria-label="Projects">
            <FolderKanban size={20} />
            <span className="absolute top-full mt-2 px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 text-xs opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap pointer-events-none">
              Projects
            </span>
          </NavLink>

          {/* Experience */}
          <NavLink to="/experience" className={linkClass} aria-label="Experience">
            <BriefcaseBusiness size={20} />
            <span className="absolute top-full mt-2 px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 text-xs opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap pointer-events-none">
              Experience
            </span>
          </NavLink>

          {/* About */}
          <NavLink to="/about" className={linkClass} aria-label="About">
            <UserRound size={20} />
            <span className="absolute top-full mt-2 px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 text-xs opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap pointer-events-none">
              About
            </span>
          </NavLink>

        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200"
          >
            {isDark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          {/* Mobile Menu */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden mx-auto max-w-6xl mt-2 p-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg">
          <div className="flex flex-col gap-2">

            <NavLink
              to="/"
              end
              className={mobileLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              <House size={20} />
              Home
            </NavLink>

            <NavLink
              to="/projects"
              className={mobileLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              <FolderKanban size={20} />
              Projects
            </NavLink>

            <NavLink
              to="/experience"
              className={mobileLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              <BriefcaseBusiness size={20} />
              Experience
            </NavLink>

            <NavLink
              to="/about"
              className={mobileLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              <UserRound size={20} />
              About
            </NavLink>

          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;

import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

export default function Navbar() {
  const { pathname } = useLocation();
  const { theme, setTheme } = useTheme();

  const linkClass = (path: string) =>
    `relative px-3 py-2 transition ${
      pathname === path
        ? "text-white"
        : "text-white/70 hover:text-white"
    }`;

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl nav-theme border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between text-white">

        {/* Logo */}
        <Link className="text-xl font-bold gradient-text" to="/">
          HopOn
        </Link>

        {/* Links */}
        <div className="hidden md:flex gap-8">
          <Link className={linkClass("/feed")} to="/feed">Feed</Link>
          <Link className={linkClass("/create")} to="/create">Create</Link>
          <Link className={linkClass("/dashboard")} to="/dashboard">Dashboard</Link>
          <Link className={linkClass("/profile/me")} to="/profile/me">Profile</Link>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-4">

          {/* 🌈 THEME SWITCHER */}
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as any)}
            className="bg-black/40 border border-white/20 rounded-lg px-3 py-2 text-sm focus:outline-none cursor-pointer"
          >
            <option value="neon">🔮 Neon</option>
            <option value="dark">🌑 Dark</option>
            <option value="light">☀️ Light</option>
          </select>

          {/* Avatar */}
          <Link to="/profile/me">
            <div className="w-10 h-10 rounded-full border-2 border-indigo-500 overflow-hidden hover:scale-105 transition">
              <img src="/me-hologram.png" alt="me" />
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
}

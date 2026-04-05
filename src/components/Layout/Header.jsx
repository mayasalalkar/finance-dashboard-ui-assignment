import { Sun, Moon, ChevronDown } from "lucide-react";
import { useRole } from "../../context/RoleContext";
import { useTheme } from "../../context/ThemeContext";

export default function Header() {
  const { role, setRole } = useRole();
  const { dark, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-20 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 px-4 sm:px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Page title area - pushed right on mobile for hamburger */}
        <div className="ml-12 lg:ml-0">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Welcome back!</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Here&apos;s your financial overview</p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          {/* Role Switcher */}
          <div className="relative">
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="appearance-none pl-3 pr-8 py-2 text-sm font-medium rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="admin">Admin</option>
              <option value="viewer">Viewer</option>
            </select>
            <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Avatar */}
          <div className="w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center">
            <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
              {role === "admin" ? "A" : "V"}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

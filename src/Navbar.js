import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { supabase } from './supabaseClient';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Check if user prefers dark mode on load
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('qt_darkMode') === 'true';
  });

  // Apply the dark class to the HTML tag whenever isDark changes
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('qt_darkMode', isDark);
  }, [isDark]);

    async function handleSignOut() {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      // If Supabase fails, I still want to log them out locally
    }
    // Force a hard page reload to clear all React state
    localStorage.removeItem('qt_currentUser');
    window.location.href = '/login';
  }

  function getLinkClass(path) {
    if (location.pathname === path) {
      return 'px-3 py-1.5 rounded-lg text-sm font-medium bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400';
    }
    return 'px-3 py-1.5 rounded-lg text-sm font-medium text-stone-400 dark:text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800';
  }

  return (
    <nav className="bg-white/80 dark:bg-stone-800/80 backdrop-blur-sm border-b border-stone-200 dark:border-stone-700 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="text-lg font-bold text-stone-900 dark:text-stone-100">
            Quick<span className="text-teal-600 dark:text-teal-400">Task</span>
          </span>
          <div className="hidden sm:flex items-center gap-1">
            <Link to="/dashboard" className={getLinkClass('/dashboard')}>Dashboard</Link>
            <Link to="/completed" className={getLinkClass('/completed')}>Completed</Link>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Dark Mode Toggle */}
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-2 rounded-lg text-stone-400 dark:text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-700 transition-colors"
            title="Toggle dark mode"
          >
            {isDark ? (
              <span className="text-sm font-bold">Light</span>
            ) : (
              <span className="text-sm font-bold">Dark</span>
            )}
          </button>

          <button
            onClick={handleSignOut}
            className="px-3 py-1.5 rounded-lg text-sm font-medium text-stone-400 dark:text-stone-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>

      <div className="sm:hidden border-t border-stone-100 dark:border-stone-700 px-4 py-2 flex gap-1">
        <Link to="/dashboard" className={getLinkClass('/dashboard')}>Dashboard</Link>
        <Link to="/completed" className={getLinkClass('/completed')}>Completed</Link>
      </div>
    </nav>
  );
}

export default Navbar;
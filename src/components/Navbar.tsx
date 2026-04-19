import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Moon, Sun, History, LogOut } from 'lucide-react';
import { useTheme } from '../theme/ThemeContext';

// 1. Define the Props to receive from App.tsx
interface NavbarProps {
  user: { name: string; email: string } | null;
  setUser: (user: any) => void;
  openAuth: () => void;
}

const Navbar = ({ user, setUser, openAuth }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement | null>(null);
  
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    if (profileOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [profileOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Summarizer', path: '/summarize' },
    { name: 'Translator', path: '/translate' },
  ];

  const userInitial = user?.name?.trim()?.[0]?.toUpperCase() ?? 'U';

  const handleLogout = () => {
    setUser(null);
    setProfileOpen(false);
    navigate('/');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#006699] shadow-lg' : 'bg-transparent'
      }`}
      style={!scrolled ? { background: 'linear-gradient(135deg, #00a1a1 0%, #007a8a 40%, #006699 100%)' } : {}}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <span className="w-9 h-9 bg-[#008080] rounded-lg flex items-center justify-center text-white text-xl">
            <i className="fa-solid fa-bolt"></i>
          </span>
          <div>
            <strong className="text-2xl font-bold text-white">TexSum</strong>
            <span className="block text-xs text-[#00cccc]">AI Based</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-white">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-medium hover:text-[#00cccc] transition ${
                location.pathname === link.path ? 'text-[#00cccc]' : ''
              }`}
            >
              {link.name}
            </Link>
          ))}

          <button onClick={toggleTheme} className="p-2 hover:bg-white/10 rounded-full transition-all">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {user ? (
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center justify-center w-9 h-9 rounded-full bg-[#00cccc] text-sm font-bold text-slate-900 shadow-md hover:scale-105 transition-transform"
              >
                {userInitial}
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-3 w-48 rounded-2xl bg-white dark:bg-gray-950 shadow-2xl border border-slate-100 dark:border-white/10 py-2 overflow-hidden animate-in fade-in slide-in-from-top-2">
                  <div className="px-4 py-2 border-b border-slate-50 dark:border-white/5">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Signed in as</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
                  </div>
                  
                  <Link
                    to="/history"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                  >
                    <History size={16} className="text-teal-500" />
                    View History
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={openAuth}
              className="flex items-center gap-3 bg-white/15 px-4 py-1.5 rounded-full text-sm hover:bg-white/20 transition-all border border-white/10"
            >
              <div className="w-7 h-7 bg-[#00cccc] rounded-full flex items-center justify-center font-bold text-xs text-slate-900">
                U
              </div>
              <span>Login / Signup</span>
            </button>
          )}
        </nav>

        {/* Mobile toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#006699] border-t border-white/10 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col px-8 py-6 space-y-6 text-white">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} onClick={() => setIsOpen(false)} className="text-lg font-medium">
                {link.name}
              </Link>
            ))}
            
            {user && (
              <Link to="/history" onClick={() => setIsOpen(false)} className="text-lg font-medium flex items-center gap-2">
                <History size={20} /> View History
              </Link>
            )}

            <button onClick={toggleTheme} className="flex items-center gap-3 text-lg font-medium">
              {isDark ? <Sun size={20} /> : <Moon size={20} />} {isDark ? 'Light Mode' : 'Dark Mode'}
            </button>

            <div className="pt-4 border-t border-white/10">
              {user ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-[#00cccc] rounded-full flex items-center justify-center font-bold text-slate-900">
                      {userInitial}
                    </div>
                    <span className="font-medium">{user.name}</span>
                  </div>
                  <button onClick={handleLogout} className="text-red-300 font-bold text-sm underline">Logout</button>
                </div>
              ) : (
                <button onClick={() => { openAuth(); setIsOpen(false); }} className="w-full bg-[#00cccc] py-3 rounded-xl text-slate-900 font-bold">
                  Login / Signup
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
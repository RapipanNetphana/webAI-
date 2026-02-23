import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu, X, Home, BookOpen, Lightbulb, Briefcase, TrendingUp, Link as LinkIcon, MapPin } from 'lucide-react';
import React, { useState } from 'react';

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/topic', label: 'Topic', icon: BookOpen },
  { path: '/innovations', label: 'Innovations', icon: Lightbulb },
  { path: '/tracking', label: 'Tracking', icon: MapPin },
  { path: '/case-studies', label: 'Case Studies', icon: Briefcase },
  { path: '/future', label: 'Future', icon: TrendingUp },
  { path: '/references', label: 'References', icon: LinkIcon },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col selection:bg-green-200 selection:text-green-900">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center shadow-lg shadow-slate-200">
                  <span className="text-green-400 font-mono font-bold text-lg">AI</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-slate-900 font-bold text-sm tracking-tight leading-none">ENERGY</span>
                  <span className="text-slate-400 font-mono text-[10px] tracking-widest leading-none mt-1">SUPPLY CHAIN</span>
                </div>
              </Link>
            </div>
            
            <div className="hidden md:block">
              <div className="flex items-center space-x-1">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all ${
                      location.pathname === item.path
                        ? 'bg-slate-900 text-white shadow-md'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    location.pathname === item.path
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </nav>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center gap-3 mb-8">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
              <span className="text-green-400 font-mono font-bold text-xs">AI</span>
            </div>
          </div>
          <p className="text-slate-400 text-xs font-mono tracking-widest uppercase mb-8">
            © 2026 IT & Supply Chain Project - AI for Energy Efficiency
          </p>
          <div className="flex justify-center gap-8 text-[10px] font-mono uppercase tracking-widest text-slate-400">
            <Link to="/" className="hover:text-slate-900 transition-colors">System Status: Online</Link>
            <Link to="/references" className="hover:text-slate-900 transition-colors">Documentation</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

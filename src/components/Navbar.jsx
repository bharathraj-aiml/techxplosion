import React, { useState } from 'react';
import { Sun, Moon, Menu, X, Terminal } from 'lucide-react';
import { SrmMcetLogo, HeaderClubLogosBar } from './Logos';

export default function Navbar({ activePage, setActivePage, theme, toggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'tracks', label: 'Tracks & Events' },
    { id: 'schedule', label: 'Key Dates' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-[var(--border-color)] transition-colors duration-300">
      {/* Top accreditation bar */}
      <div className="bg-[var(--bg-card-subtle)] py-1.5 px-4 text-xs text-[var(--text-muted)] border-b border-[var(--border-color)] flex flex-wrap items-center justify-between gap-2 jb-mono">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-[var(--brand-primary)] flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5" /> AICTE Approved • Anna University Affiliated
          </span>
        </div>
        <div className="hidden md:flex items-center gap-4 text-[11px]">
          <span>Auditorium, SRM MCET</span>
          <span className="text-[var(--brand-primary)]">•</span>
          <span>Date: 30/09/2026</span>
          <span className="text-[var(--brand-primary)]">•</span>
          <a 
            href="https://srmmcet.edu.in" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-[var(--brand-primary)] hover:underline font-bold"
          >
            srmmcet.edu.in ↗
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Left branding */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="cursor-pointer flex items-center gap-4 group"
        >
          <SrmMcetLogo />
          <div className="h-8 w-px bg-[var(--border-color)] hidden lg:block"></div>
          <div className="hidden lg:block">
            <HeaderClubLogosBar />
          </div>
        </div>

        {/* Center / Right Nav Items */}
        <div className="hidden md:flex items-center gap-1.5 lg:gap-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold jb-mono transition-all ${
                activePage === link.id
                  ? 'bg-[var(--brand-primary)] text-[#0d1017] shadow-sm font-extrabold'
                  : 'text-[var(--text-main)] hover:bg-[var(--bg-card-subtle)] hover:text-[var(--brand-primary)]'
              }`}
            >
              {link.label}
            </button>
          ))}

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-[var(--bg-card-subtle)] text-[var(--text-main)] border border-[var(--border-color)] hover:border-[var(--brand-primary)] transition-all ml-1.5"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[var(--brand-primary)]" />
            ) : (
              <Moon className="w-4 h-4 text-[var(--text-main)]" />
            )}
          </button>

          {/* Primary CTA button */}
          <button
            onClick={() => handleNavClick('register')}
            className={`ml-2 px-5 py-2.5 rounded-xl font-bold text-xs jb-mono bg-gradient-to-r from-[var(--brand-primary)] to-[#a07c1e] text-[#0d1017] shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 uppercase tracking-wider ${
              activePage === 'register' ? 'ring-2 ring-[var(--brand-primary)]' : ''
            }`}
          >
            Register Now
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-[var(--bg-card-subtle)] text-[var(--text-main)]"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-[var(--brand-primary)]" /> : <Moon className="w-5 h-5 text-[var(--text-main)]" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-[var(--bg-card-subtle)] text-[var(--text-main)]"
            aria-label="Open Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[var(--bg-card)] border-b border-[var(--border-color)] px-4 pt-3 pb-6 flex flex-col gap-2">
          <div className="py-2 border-b border-[var(--border-color)] mb-2">
            <HeaderClubLogosBar />
          </div>
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`text-left px-4 py-2.5 rounded-lg font-semibold text-xs jb-mono transition-all ${
                activePage === link.id
                  ? 'bg-[var(--brand-primary)] text-[#0d1017]'
                  : 'text-[var(--text-main)] hover:bg-[var(--bg-card-subtle)]'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('register')}
            className="mt-2 w-full py-3 rounded-xl font-bold text-center text-[#0d1017] bg-gradient-to-r from-[var(--brand-primary)] to-[#a07c1e] jb-mono text-xs shadow-lg uppercase tracking-wider"
          >
            Register Now (₹250 per head)
          </button>
        </div>
      )}
    </header>
  );
}

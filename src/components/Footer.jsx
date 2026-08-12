import React from 'react';
import { MapPin, Phone, Mail, ExternalLink, ShieldCheck } from 'lucide-react';
import { SrmMcetLogo, SrmGroupLogo, HeaderClubLogosBar } from './Logos';

export default function Footer({ setActivePage }) {
  const handleFooterNav = (sectionId) => {
    setActivePage(sectionId);
    if (['home', 'about', 'tracks', 'schedule', 'contact'].includes(sectionId)) {
      const el = document.getElementById(`${sectionId}-section`) || document.getElementById('home');
      if (el) {
        const yOffset = -80;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[var(--bg-card)] border-t border-[var(--border-color)] text-[var(--text-main)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Column 1: Event & College info */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <SrmMcetLogo size="sm" />
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              <strong className="text-[var(--brand-primary)]">TechXplosion'26</strong> is a State Level Technical Symposium organized by the Department of Computer Science and Engineering, SRM Madurai College for Engineering and Technology.
            </p>
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <ShieldCheck className="w-4 h-4 text-[var(--accent-emerald)] flex-shrink-0" />
              <span>Approved by AICTE • Affiliated to Anna University</span>
            </div>
          </div>

          {/* Column 2: Quick Links & Navigation */}
          <div className="flex flex-col gap-3">
            <h4 className="font-heading font-bold text-sm tracking-wider uppercase text-[var(--brand-primary)]">
              Quick Navigation
            </h4>
            <ul className="flex flex-col gap-2 text-xs text-[var(--text-muted)]">
              <li>
                <button onClick={() => handleFooterNav('home')} className="hover:text-[var(--brand-primary)] transition-colors">
                  Symposium Home
                </button>
              </li>
              <li>
                <button onClick={() => handleFooterNav('about')} className="hover:text-[var(--brand-primary)] transition-colors">
                  Chief Guest & Organizers
                </button>
              </li>
              <li>
                <button onClick={() => handleFooterNav('tracks')} className="hover:text-[var(--brand-primary)] transition-colors">
                  Track 1 & Track 2 Events
                </button>
              </li>
              <li>
                <button onClick={() => handleFooterNav('register')} className="hover:text-[var(--brand-primary)] transition-colors font-semibold text-[var(--brand-primary)]">
                  Register Now (₹250)
                </button>
              </li>
              <li>
                <button onClick={() => handleFooterNav('contact')} className="hover:text-[var(--brand-primary)] transition-colors">
                  Student Coordinators & Help
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Venue Details */}
          <div className="flex flex-col gap-3">
            <h4 className="font-heading font-bold text-sm tracking-wider uppercase text-[var(--brand-primary)]">
              Venue & Contact
            </h4>
            <div className="flex flex-col gap-2.5 text-xs text-[var(--text-muted)]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[var(--brand-primary)] flex-shrink-0 mt-0.5" />
                <span>Auditorium, SRM MCET, Chinthamani Nedungulam Road, Pottapalayam, Sivaganga District, Tamil Nadu, 630612</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[var(--brand-primary)] flex-shrink-0" />
                <span>7845775188 / 7845776188</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[var(--brand-primary)] flex-shrink-0" />
                <span>admissions@srmmcet.edu.in</span>
              </div>
            </div>
          </div>

          {/* Column 4: Official College Portal Notice */}
          <div className="flex flex-col gap-3 p-4 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)]">
            <h4 className="font-heading font-bold text-xs tracking-wider uppercase text-main flex items-center gap-1.5">
              <span>College Portal</span>
              <ExternalLink className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
            </h4>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              For any other queries not related to registration (admissions, courses, hostel, campus info), please visit the official college website:
            </p>
            <a
              href="https://srmmcet.edu.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-[var(--brand-primary)] to-[#a07c1e] text-[#0d1017] text-xs font-bold hover:opacity-90 transition-all shadow-sm"
            >
              Visit srmmcet.edu.in <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

        {/* Club logos showcase */}
        <div className="mt-8 pt-8 border-t border-[var(--border-color)] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs font-semibold text-[var(--text-muted)] mr-1">Co-hosted by:</span>
            <HeaderClubLogosBar />
          </div>
          <div className="flex items-center gap-3">
            <SrmGroupLogo size="sm" />
            <span className="text-xs text-[var(--text-muted)]">TechXplosion'26 © Department of CSE, SRM MCET.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

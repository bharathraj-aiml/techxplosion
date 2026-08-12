import React, { useState, useEffect } from 'react';
import { 
  Calendar, MapPin, Award, Users, Cpu, Code2, Sparkles, ArrowRight, 
  CheckCircle2, Clock, Zap, ShieldCheck, Phone, MessageSquare, ExternalLink, Trophy, Terminal, Flame, Crown, Send, AlertCircle, User
} from 'lucide-react';
import { HeaderClubLogosBar, SrmGroupLogo, SrmMcetLogo } from '../components/Logos';
import chiefGuestImg from '../assets/cheifguest.jpg';
import srmmcetLogo from '../assets/srmmcet.png';
import srmLogo from '../assets/srm.png';
import { saveContactQuery } from '../services/dbService';

export default function HomePage({ activeSection, setActivePage, setPreselectedTrack }) {
  // Countdown Timer state to 30/09/2026
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Contact Form State
  const [queryForm, setQueryForm] = useState({ name: '', email: '', message: '' });
  const [submittingQuery, setSubmittingQuery] = useState(false);
  const [querySubmitted, setQuerySubmitted] = useState(false);
  const [queryError, setQueryError] = useState(null);

  // Handle section scrolling from Navbar navigation clicks
  useEffect(() => {
    if (!activeSection) return;
    if (activeSection === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(`${activeSection}-section`);
      if (el) {
        const yOffset = -80;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  }, [activeSection]);

  useEffect(() => {
    const targetDate = new Date('2026-09-30T09:00:00+05:30').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleTrackRegister = (track) => {
    if (setPreselectedTrack) {
      setPreselectedTrack(track);
    }
    setActivePage('register');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!queryForm.name.trim() || !queryForm.email.trim() || !queryForm.message.trim()) {
      setQueryError('Please fill in all fields before submitting.');
      return;
    }
    setSubmittingQuery(true);
    setQueryError(null);
    try {
      await saveContactQuery({
        name: queryForm.name.trim(),
        email: queryForm.email.trim(),
        message: queryForm.message.trim()
      });
      setQuerySubmitted(true);
      setQueryForm({ name: '', email: '', message: '' });
    } catch (err) {
      console.error(err);
      setQueryError('Could not submit query. Please try again.');
    } finally {
      setSubmittingQuery(false);
    }
  };

  return (
    <div id="home" className="space-y-20 pb-20">
      
      {/* ═══════════ HERO SECTION ═══════════ */}
      <section className="relative overflow-hidden pt-12 pb-20 bg-circuit-pattern border-b border-[var(--border-color)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          
          {/* College branding bar with white containers for pristine logo colors */}
          <div className="flex items-center justify-center gap-4 animate-fade-up">
            <div className="bg-white p-1 rounded-full border border-amber-400/40 shadow-sm">
              <img src={srmmcetLogo} alt="SRM MCET" className="w-14 h-14 rounded-full object-contain" />
            </div>
            <div className="bg-white p-1 rounded-full border border-amber-400/40 shadow-sm">
              <img src={srmLogo} alt="SRM Group" className="w-12 h-12 rounded-full object-contain" />
            </div>
            <div className="text-left hidden sm:block">
              <p className="text-xs font-bold text-[var(--text-main)] jb-mono uppercase tracking-widest">SRM Madurai College for Engineering & Technology</p>
              <p className="text-[10px] text-[var(--brand-primary)] jb-mono font-bold">Department of Computer Science and Engineering</p>
            </div>
          </div>

          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--badge-bg)] border border-[var(--brand-primary)]/30 text-[var(--badge-text)] text-xs font-bold jb-mono">
            <Crown className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
            <span>STATE LEVEL TECHNICAL SYMPOSIUM</span>
          </div>

          {/* Main Title & Tagline */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <h1 className="text-6xl sm:text-7xl lg:text-9xl font-extrabold tracking-tighter">
              Tech<span className="text-gradient-gold">Xplosion</span><span className="text-[var(--accent-crimson)]">'26</span>
            </h1>
            <p className="text-xl sm:text-2xl font-extrabold tracking-[0.3em] text-[var(--brand-primary)] jb-mono uppercase">
              Code • Connect • Create
            </p>
            <p className="text-base sm:text-lg text-[var(--text-muted)] italic font-heading">
              "The Next Big Idea Starts Here"
            </p>
          </div>

          {/* Countdown Timer - FLAT DESIGN, NO SHADOWS, NO HOVER EFFECTS */}
          <div className="max-w-2xl mx-auto p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] font-bold mb-4 flex items-center justify-center gap-2 jb-mono">
              <Clock className="w-3.5 h-3.5 text-[var(--brand-primary)]" /> countdown to symposium
            </p>
            <div className="grid grid-cols-4 gap-3 text-center">
              {[
                { val: timeLeft.days, label: 'Days' },
                { val: timeLeft.hours, label: 'Hours' },
                { val: timeLeft.minutes, label: 'Mins' },
                { val: timeLeft.seconds, label: 'Secs' },
              ].map((item) => (
                <div key={item.label} className="p-3.5 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)]">
                  <span className="block text-2xl sm:text-4xl font-extrabold jb-mono text-[var(--brand-primary)]">
                    {String(item.val).padStart(2, '0')}
                  </span>
                  <span className="text-[9px] sm:text-[10px] text-[var(--text-muted)] font-bold uppercase tracking-widest jb-mono">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Metadata quick bar */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-[var(--text-muted)] jb-mono">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]">
              <Calendar className="w-4 h-4 text-[var(--brand-primary)]" /> 30 / 09 / 2026
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]">
              <MapPin className="w-4 h-4 text-[var(--brand-primary)]" /> Auditorium, SRM MCET
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]">
              <Zap className="w-4 h-4 text-[var(--brand-primary)]" /> ₹250 / Head
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => handleTrackRegister('Both')}
              className="w-full sm:w-auto px-9 py-4 rounded-xl font-extrabold text-xs jb-mono uppercase tracking-[0.15em] bg-gradient-to-r from-[var(--brand-primary)] to-[#a07c1e] text-[#0d1017] hover:opacity-95 transition-all flex items-center justify-center gap-3"
            >
              Register Now — ₹250 <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('tracks-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-7 py-4 rounded-xl font-bold text-xs jb-mono uppercase tracking-wider bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)] hover:border-[var(--brand-primary)] transition-all"
            >
              Explore Event Tracks
            </button>
          </div>

        </div>
      </section>

      {/* ═══════════ APPROVALS & CO-HOSTS BANNER ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="font-heading font-bold text-sm text-[var(--text-main)] flex items-center justify-center md:justify-start gap-2">
              <ShieldCheck className="w-4.5 h-4.5 text-[var(--accent-emerald)]" /> Institutional Approvals & Affiliations
            </h3>
            <p className="text-xs text-[var(--text-muted)] jb-mono">
              Approved by AICTE, New Delhi | Affiliated to Anna University, Chennai
            </p>
          </div>
          <div className="h-8 w-px bg-[var(--border-color)] hidden md:block"></div>
          <div className="flex flex-col items-center md:items-end gap-2">
            <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest jb-mono">Co-Hosting Bodies</span>
            <HeaderClubLogosBar />
          </div>
        </div>
      </section>

      {/* ═══════════ ABOUT SYMPOSIUM + CHIEF GUEST ═══════════ */}
      <section id="about-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--badge-bg)] text-[var(--brand-primary)] text-xs font-bold jb-mono uppercase tracking-wider">
              About TechXplosion'26
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-main)]">
              Unleashing Technical Innovation & Excellence
            </h2>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Organized by the Department of Computer Science and Engineering at SRM Madurai College for Engineering and Technology (SRM MCET), <strong className="text-[var(--text-main)]">TechXplosion'26</strong> is the premier state-level technical symposium bringing together engineering talent from across Tamil Nadu.
            </p>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Featuring competitive algorithm jigsaws, prompt engineering warfare, AI video creation, paper presentations, and a flagship <strong className="text-[var(--text-main)]">AI Hackathon</strong>, TechXplosion'26 provides an unrivaled stage to demonstrate problem-solving and technical innovation.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 jb-mono">
              <div className="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-center">
                <span className="block text-2xl font-extrabold text-[var(--brand-primary)]">2 Tracks</span>
                <span className="text-[11px] text-[var(--text-muted)]">Tech + AI Hackathon</span>
              </div>
              <div className="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-center">
                <span className="block text-2xl font-extrabold text-[var(--text-main)]">7+ Events</span>
                <span className="text-[11px] text-[var(--text-muted)]">Coding & Non-Tech</span>
              </div>
              <div className="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-center col-span-2 sm:col-span-1">
                <span className="block text-2xl font-extrabold text-[var(--brand-primary)]">₹250</span>
                <span className="text-[11px] text-[var(--text-muted)]">Flat Fee / Head</span>
              </div>
            </div>
          </div>

          {/* Chief Guest Card — REAL PHOTO WITH WHITE LOGO CONTAINER */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-5 relative overflow-hidden">
              <div className="inline-block px-3 py-1 rounded-md bg-[var(--badge-bg)] text-[var(--brand-primary)] text-[10px] font-bold uppercase tracking-[0.2em] jb-mono">
                CHIEF GUEST
              </div>
              <div className="flex items-center gap-5">
                <div className="w-20 h-20 rounded-2xl overflow-hidden ring-2 ring-[var(--brand-primary)]/40 flex-shrink-0 bg-white p-0.5">
                  <img 
                    src={chiefGuestImg} 
                    alt="Naveen Groky Kamaraj" 
                    className="w-full h-full object-cover object-top rounded-xl"
                  />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-lg text-[var(--text-main)]">
                    Naveen Groky Kamaraj
                  </h3>
                  <p className="text-xs font-bold text-[var(--brand-primary)] jb-mono">
                    FinTech Innovator | Systems Architect (25+ Yrs)
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] jb-mono">
                    Algorithmic Trading Expert
                  </p>
                </div>
              </div>
              <hr className="border-[var(--border-color)]" />
              <p className="text-xs text-[var(--text-muted)] leading-relaxed italic">
                "Distinguished FinTech architect with over two decades of experience designing high-frequency algorithmic trading infrastructure and enterprise distributed systems."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ EVENT TRACKS SHOWCASE ═══════════ */}
      <section id="tracks-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-main)]">
            Symposium Event Tracks
          </h2>
          <p className="text-xs text-[var(--text-muted)] max-w-xl mx-auto jb-mono">
            Register for Track 1 (Technical & Non-Technical), Track 2 (AI Hackathon), or BOTH.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* TRACK 1 CARD */}
          <div className="p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] flex flex-col justify-between space-y-6 group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1 rounded-full bg-[var(--badge-bg)] text-[var(--brand-primary)] text-xs font-bold jb-mono uppercase tracking-wider">
                  Track 1
                </span>
                <span className="text-xs text-[var(--text-muted)] font-semibold jb-mono">5 Tech + 2 Non-Tech</span>
              </div>
              <h3 className="text-2xl font-extrabold text-[var(--text-main)]">
                Technical & Non-Technical Events
              </h3>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Test your coding skills, prompt engineering precision, algorithm jigsaw solving, and strategic IPL auction bidding.
              </p>

              <div className="space-y-4 pt-2">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--brand-primary)] mb-2 jb-mono">Technical Competitions</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                    {['Prompt War', 'Code Jigsaw', 'Clash of Code', 'AI Video Creation', 'Paper Palooza'].map((evt) => (
                      <div key={evt} className="flex items-center gap-2 p-2.5 rounded-xl bg-[var(--bg-card-subtle)] text-[var(--text-main)] font-semibold border border-[var(--border-color)]">
                        <Code2 className="w-3.5 h-3.5 text-[var(--brand-primary)]" /> {evt}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-crimson)] mb-2 jb-mono">Non-Technical Competitions</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                    {['IPL Auction', 'Guess the Logo'].map((evt) => (
                      <div key={evt} className="flex items-center gap-2 p-2.5 rounded-xl bg-[var(--bg-card-subtle)] text-[var(--text-main)] font-semibold border border-[var(--border-color)]">
                        <Trophy className="w-3.5 h-3.5 text-[var(--accent-crimson)]" /> {evt}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleTrackRegister('Track 1')}
              className="w-full py-3.5 rounded-xl font-bold text-xs jb-mono uppercase tracking-wider bg-gradient-to-r from-[var(--brand-primary)] to-[#a07c1e] text-[#0d1017] hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              Register for Track 1 <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* TRACK 2 CARD */}
          <div className="p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] flex flex-col justify-between space-y-6 group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1 rounded-full bg-[var(--accent-crimson-glow)] text-[var(--accent-crimson)] text-xs font-bold jb-mono uppercase tracking-wider">
                  Track 2
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-crimson-glow)] text-[var(--accent-crimson)] text-[10px] font-extrabold jb-mono uppercase tracking-wider">FLAGSHIP</span>
              </div>
              <h3 className="text-2xl font-extrabold text-[var(--text-main)]">
                AI Hackathon
              </h3>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Theme: <strong className="text-[var(--text-main)] italic">"Innovate • Build • Impact"</strong>. Prototype generative AI, agentic workflows, or computer vision solutions.
              </p>

              <div className="p-5 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-main)] jb-mono">
                  <Cpu className="w-4 h-4 text-[var(--accent-crimson)]" /> AI Hackathon Details
                </div>
                <ul className="text-xs text-[var(--text-muted)] space-y-2.5">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-emerald)]" /> Individual or Team participation (up to 5)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-emerald)]" /> Live mentor guidance & evaluation
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-emerald)]" /> Cash prizes & certificate of excellence
                  </li>
                </ul>
              </div>
            </div>

            <button
              onClick={() => handleTrackRegister('Track 2')}
              className="w-full py-3.5 rounded-xl font-bold text-xs jb-mono uppercase tracking-wider bg-[var(--accent-crimson)] text-white hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              Register for AI Hackathon <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* BOTH TRACKS BANNER */}
        <div className="p-7 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-heading font-extrabold text-base text-[var(--text-main)]">
              Want to participate in Both Tracks?
            </h4>
            <p className="text-xs text-[var(--text-muted)] jb-mono">
              Select both Track 1 and Track 2 in the registration form for flat ₹250 per participant!
            </p>
          </div>
          <button
            onClick={() => handleTrackRegister('Both')}
            className="px-7 py-3.5 rounded-xl font-bold text-xs jb-mono uppercase tracking-wider bg-gradient-to-r from-[var(--brand-primary)] to-[#a07c1e] text-[#0d1017] hover:opacity-90 transition-all whitespace-nowrap"
          >
            Select Both Tracks
          </button>
        </div>
      </section>

      {/* ═══════════ KEY DATES & FEE CARDS ═══════════ */}
      <section id="schedule-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-3">
            <Calendar className="w-7 h-7 text-[var(--brand-primary)]" />
            <h4 className="font-heading font-bold text-xs text-[var(--text-main)] uppercase tracking-wider jb-mono">Event Date</h4>
            <p className="text-2xl font-extrabold text-[var(--brand-primary)] jb-mono">30 / 09 / 2026</p>
            <p className="text-[11px] text-[var(--text-muted)]">Wednesday (Full Day Event)</p>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-3">
            <Clock className="w-7 h-7 text-[var(--accent-crimson)]" />
            <h4 className="font-heading font-bold text-xs text-[var(--text-main)] uppercase tracking-wider jb-mono">Registration Deadline</h4>
            <p className="text-2xl font-extrabold text-[var(--accent-crimson)] jb-mono">10 / 09 / 2026</p>
            <p className="text-[11px] text-[var(--text-muted)]">Limited entries per track</p>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-3">
            <Zap className="w-7 h-7 text-[var(--accent-emerald)]" />
            <h4 className="font-heading font-bold text-xs text-[var(--text-main)] uppercase tracking-wider jb-mono">Registration Fee</h4>
            <p className="text-2xl font-extrabold text-[var(--accent-emerald)] jb-mono">₹250 / Head</p>
            <p className="text-[11px] text-[var(--text-muted)]">Includes kit, lunch & certificate</p>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-3">
            <MapPin className="w-7 h-7 text-[var(--text-main)]" />
            <h4 className="font-heading font-bold text-xs text-[var(--text-main)] uppercase tracking-wider jb-mono">Event Venue</h4>
            <p className="text-base font-extrabold text-[var(--text-main)]">Auditorium, SRM MCET</p>
            <p className="text-[11px] text-[var(--text-muted)]">Pottapalayam, Sivaganga Dist</p>
          </div>
        </div>
      </section>

      {/* ═══════════ ORGANIZERS & COORDINATORS ═══════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-main)]">
            Symposium Organizers & Leadership
          </h2>
          <p className="text-xs text-[var(--text-muted)] jb-mono">
            Faculty conveners and student coordinators managing TechXplosion'26
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Convener */}
          <div className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--brand-primary)] to-[#a07c1e] mx-auto flex items-center justify-center text-[#0d1017] font-bold jb-mono text-sm">
              CON
            </div>
            <h4 className="font-heading font-extrabold text-base text-[var(--text-main)]">Dr. S. Durairaj</h4>
            <p className="text-xs font-bold text-[var(--brand-primary)] jb-mono">Convener</p>
            <p className="text-xs text-[var(--text-muted)]">Principal, SRM MCET</p>
          </div>

          {/* Co-Convener */}
          <div className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--brand-primary)] to-[#a07c1e] mx-auto flex items-center justify-center text-[#0d1017] font-bold jb-mono text-sm">
              CO-C
            </div>
            <h4 className="font-heading font-extrabold text-base text-[var(--text-main)]">Dr. C. Callins Christiyana</h4>
            <p className="text-xs font-bold text-[var(--brand-primary)] jb-mono">Co-Convener</p>
            <p className="text-xs text-[var(--text-muted)]">Prof / HOD - CSE</p>
          </div>

          {/* Student Coord 1 */}
          <div className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-[var(--bg-card-subtle)] text-[var(--text-main)] mx-auto flex items-center justify-center font-bold jb-mono text-sm border border-[var(--border-color)]">
              HR
            </div>
            <div>
              <h4 className="font-heading font-extrabold text-base text-[var(--text-main)]">Hirthish R</h4>
              <p className="text-xs font-bold text-[var(--brand-primary)] jb-mono">Student Coordinator</p>
            </div>
            <div className="flex items-center justify-center gap-2 text-xs jb-mono">
              <a href="tel:9789310574" className="p-2 rounded-lg bg-[var(--bg-card-subtle)] hover:text-[var(--brand-primary)] transition-colors border border-[var(--border-color)]">
                <Phone className="w-4 h-4" />
              </a>
              <a href="https://wa.me/919789310574" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-[var(--bg-card-subtle)] text-[var(--accent-emerald)] border border-[var(--border-color)]">
                <MessageSquare className="w-4 h-4" />
              </a>
              <span className="text-xs font-bold">97893 10574</span>
            </div>
          </div>

          {/* Student Coord 2 */}
          <div className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-[var(--bg-card-subtle)] text-[var(--text-main)] mx-auto flex items-center justify-center font-bold jb-mono text-sm border border-[var(--border-color)]">
              VG
            </div>
            <div>
              <h4 className="font-heading font-extrabold text-base text-[var(--text-main)]">Vijayarajan G</h4>
              <p className="text-xs font-bold text-[var(--brand-primary)] jb-mono">Student Coordinator</p>
            </div>
            <div className="flex items-center justify-center gap-2 text-xs jb-mono">
              <a href="tel:8667597525" className="p-2 rounded-lg bg-[var(--bg-card-subtle)] hover:text-[var(--brand-primary)] transition-colors border border-[var(--border-color)]">
                <Phone className="w-4 h-4" />
              </a>
              <a href="https://wa.me/918667597525" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-[var(--bg-card-subtle)] text-[var(--accent-emerald)] border border-[var(--border-color)]">
                <MessageSquare className="w-4 h-4" />
              </a>
              <span className="text-xs font-bold">86675 97525</span>
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════ EMBEDDED CONTACT & QUERIES SECTION ═══════════ */}
      <section id="contact-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 border-t border-[var(--border-color)] space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--badge-bg)] text-[var(--badge-text)] text-xs font-bold jb-mono border border-[var(--brand-primary)]/30">
            <Terminal className="w-3.5 h-3.5 text-[var(--brand-primary)]" /> support_desk
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-main)]">
            Contact & Queries
          </h2>
          <p className="text-xs text-[var(--text-muted)] max-w-xl mx-auto jb-mono">
            Have questions regarding TechXplosion'26 registration, events, or accommodation? Contact our student coordinators or submit a query.
          </p>
        </div>

        {/* OFFICIAL COLLEGE WEBSITE NOTICE BANNER */}
        <div className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-heading font-extrabold text-base text-[var(--text-main)] flex items-center justify-center sm:justify-start gap-2">
              <span>General College & Admissions Queries</span>
              <ExternalLink className="w-4 h-4 text-[var(--brand-primary)]" />
            </h3>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed jb-mono">
              For general campus info, courses, or admissions, visit the official SRM MCET college website.
            </p>
          </div>
          <a
            href="https://srmmcet.edu.in"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[var(--brand-primary)] to-[#a07c1e] text-[#0d1017] text-xs font-bold jb-mono hover:opacity-90 transition-all whitespace-nowrap flex items-center gap-2 uppercase tracking-wider"
          >
            Visit srmmcet.edu.in <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* CONTACT FORM & DETAILS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Quick Query Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-6">
            <div className="border-b border-[var(--border-color)] pb-4 space-y-1">
              <h3 className="text-lg font-heading font-extrabold text-[var(--text-main)]">
                Send Us a Quick Message
              </h3>
              <p className="text-xs text-[var(--text-muted)] jb-mono">
                Submit a query directly to our symposium coordinators.
              </p>
            </div>

            {querySubmitted ? (
              <div className="p-6 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] text-center space-y-3 jb-mono">
                <CheckCircle2 className="w-10 h-10 text-[var(--accent-emerald)] mx-auto" />
                <h4 className="font-heading font-bold text-lg text-[var(--accent-emerald)]">Message Received!</h4>
                <p className="text-xs text-[var(--text-muted)]">
                  Thank you for reaching out. Our team will review your message shortly.
                </p>
                <button
                  onClick={() => setQuerySubmitted(false)}
                  className="px-4 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-main)] jb-mono hover:border-[var(--brand-primary)] transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                {queryError && (
                  <div className="p-3 rounded-lg bg-[var(--accent-crimson-glow)] border border-[var(--accent-crimson)]/50 text-xs text-[var(--accent-crimson)] jb-mono">
                    {queryError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[var(--text-main)] uppercase tracking-wider mb-1 jb-mono">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={queryForm.name}
                      onChange={(e) => setQueryForm(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Full Name"
                      className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:ring-1 focus:ring-[var(--brand-primary)] jb-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[var(--text-main)] uppercase tracking-wider mb-1 jb-mono">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={queryForm.email}
                      onChange={(e) => setQueryForm(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="Email Address"
                      className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:ring-1 focus:ring-[var(--brand-primary)] jb-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--text-main)] uppercase tracking-wider mb-1 jb-mono">
                    Your Message / Query *
                  </label>
                  <textarea
                    required
                    rows="4"
                    value={queryForm.message}
                    onChange={(e) => setQueryForm(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Ask about events, rules, accommodation..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:ring-1 focus:ring-[var(--brand-primary)] jb-mono"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={submittingQuery}
                  className="px-7 py-3 rounded-xl bg-gradient-to-r from-[var(--brand-primary)] to-[#a07c1e] text-[#0d1017] font-extrabold text-xs jb-mono uppercase tracking-wider shadow-md hover:opacity-90 transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {submittingQuery ? (
                    <span>Submitting Query...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Campus Address & Contacts */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-6">
            <div className="border-b border-[var(--border-color)] pb-4 space-y-1">
              <h3 className="text-lg font-heading font-extrabold text-[var(--text-main)]">
                Campus Location
              </h3>
              <p className="text-xs text-[var(--text-muted)] jb-mono">
                SRM Madurai College for Engineering & Technology
              </p>
            </div>

            <div className="space-y-4 text-xs jb-mono">
              <div className="p-4 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] space-y-2">
                <span className="text-[var(--text-muted)] font-bold uppercase tracking-wider text-[10px]">Auditorium Venue</span>
                <p className="text-[var(--text-main)] font-semibold leading-relaxed">
                  Chinthamani Nedungulam Road, Pottapalayam, Sivaganga District, Tamil Nadu, 630612
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] space-y-1.5">
                <span className="text-[var(--text-muted)] font-bold uppercase tracking-wider text-[10px]">Direct Phone Contacts</span>
                <p className="text-[var(--text-main)] font-semibold">Student Co: 97893 10574 / 86675 97525</p>
                <p className="text-[var(--text-muted)]">College Office: 7845775188 / 7845776188</p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] space-y-1">
                <span className="text-[var(--text-muted)] font-bold uppercase tracking-wider text-[10px]">Email Contact</span>
                <p className="text-[var(--brand-primary)] font-bold">admissions@srmmcet.edu.in</p>
              </div>
            </div>
          </div>

        </div>

      </section>

    </div>
  );
}

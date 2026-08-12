import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, MessageSquare, ExternalLink, Send, CheckCircle2, AlertCircle, User, ShieldCheck, Terminal
} from 'lucide-react';
import { saveContactQuery } from '../services/dbService';

export default function ContactPage() {
  const [queryForm, setQueryForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleSubmitQuery = async (e) => {
    e.preventDefault();
    if (!queryForm.name.trim() || !queryForm.email.trim() || !queryForm.message.trim()) {
      setErrorMsg('Please fill in all fields before submitting.');
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);

    try {
      await saveContactQuery({
        name: queryForm.name.trim(),
        email: queryForm.email.trim(),
        message: queryForm.message.trim()
      });

      setSubmittedSuccess(true);
      setQueryForm({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('Contact query submit error:', err);
      setErrorMsg('Could not submit query. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--badge-bg)] text-[var(--badge-text)] text-xs font-bold jb-mono border border-[var(--brand-primary)]/30">
          <Terminal className="w-3.5 h-3.5" /> support_desk
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-main)]">
          Contact & Queries
        </h1>
        <p className="text-xs text-[var(--text-muted)] max-w-xl mx-auto jb-mono">
          Have questions regarding TechXplosion'26 registration, events, or accommodation? Get in touch with our student coordinators below.
        </p>
      </div>

      {/* MANDATORY OFFICIAL COLLEGE WEBSITE NOTICE BANNER */}
      <div className="p-6 rounded-2xl bg-[var(--bg-card)] border-2 border-[var(--brand-primary)]/40 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 premium-gradient-border">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="font-heading font-extrabold text-base text-[var(--text-main)] flex items-center justify-center sm:justify-start gap-2">
            <span>General College & Admissions Queries</span>
            <ExternalLink className="w-4 h-4 text-[var(--brand-primary)]" />
          </h3>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed jb-mono">
            For any other queries not related to registration (admissions, courses, general campus info), please visit the official college website.
          </p>
        </div>
        <a
          href="https://srmmcet.edu.in"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-[var(--brand-primary)] to-[#a07c1e] text-[#0d1017] text-xs font-bold jb-mono hover:opacity-90 transition-all shadow-md whitespace-nowrap flex items-center gap-2 uppercase tracking-wider"
        >
          Visit srmmcet.edu.in <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* STUDENT COORDINATORS & CONVENERS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Student Coordinators */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-6 shadow-lg">
          <div className="flex items-center gap-3 border-b border-[var(--border-color)] pb-4">
            <Phone className="w-5 h-5 text-[var(--brand-primary)]" />
            <h2 className="text-xl font-heading font-extrabold text-[var(--text-main)]">
              Student Coordinators
            </h2>
          </div>

          <div className="space-y-4">
            {/* Hirthish R */}
            <div className="p-4 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] space-y-3 jb-mono card-hover-lift">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading font-extrabold text-base text-[var(--text-main)]">Hirthish R</h3>
                  <span className="text-xs font-bold text-[var(--brand-primary)]">Student Coordinator</span>
                </div>
                <span className="text-xs font-bold text-[var(--text-main)]">97893 10574</span>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="tel:9789310574"
                  className="flex-1 py-2 px-3 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-main)] hover:border-[var(--brand-primary)] transition-all text-center flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[var(--brand-primary)]" /> Call
                </a>
                <a
                  href="https://wa.me/919789310574"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-color)] text-xs font-bold text-[var(--accent-emerald)] hover:bg-[var(--accent-emerald-bg)] transition-all text-center flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
                </a>
              </div>
            </div>

            {/* Vijayarajan G */}
            <div className="p-4 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] space-y-3 jb-mono card-hover-lift">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading font-extrabold text-base text-[var(--text-main)]">Vijayarajan G</h3>
                  <span className="text-xs font-bold text-[var(--brand-primary)]">Student Coordinator</span>
                </div>
                <span className="text-xs font-bold text-[var(--text-main)]">86675 97525</span>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="tel:8667597525"
                  className="flex-1 py-2 px-3 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-main)] hover:border-[var(--brand-primary)] transition-all text-center flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[var(--brand-primary)]" /> Call
                </a>
                <a
                  href="https://wa.me/918667597525"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-color)] text-xs font-bold text-[var(--accent-emerald)] hover:bg-[var(--accent-emerald-bg)] transition-all text-center flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Faculty Conveners & College Address */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-6 shadow-lg">
          <div className="flex items-center gap-3 border-b border-[var(--border-color)] pb-4">
            <User className="w-5 h-5 text-[var(--brand-primary)]" />
            <h2 className="text-xl font-heading font-extrabold text-[var(--text-main)]">
              Faculty Leadership
            </h2>
          </div>

          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] space-y-1">
              <span className="text-[var(--brand-primary)] font-bold uppercase tracking-wider text-[10px] jb-mono">Convener</span>
              <h3 className="font-heading font-extrabold text-base text-[var(--text-main)]">Dr. S. Durairaj</h3>
              <p className="text-[var(--text-muted)]">Principal, SRM MCET</p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] space-y-1">
              <span className="text-[var(--brand-primary)] font-bold uppercase tracking-wider text-[10px] jb-mono">Co-Convener</span>
              <h3 className="font-heading font-extrabold text-base text-[var(--text-main)]">Dr. C. Callins Christiyana</h3>
              <p className="text-[var(--text-muted)]">Professor & HOD — Computer Science & Engineering</p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] space-y-2 jb-mono">
              <span className="text-[var(--text-muted)] font-bold uppercase tracking-wider text-[10px]">Campus Address</span>
              <p className="text-[var(--text-main)] font-semibold leading-relaxed">
                SRM Madurai College for Engineering and Technology, Chinthamani Nedungulam Road, Pottapalayam, Sivaganga District, Tamil Nadu, 630612
              </p>
              <div className="pt-2 text-[11px] text-[var(--text-muted)] space-y-1 border-t border-[var(--border-color)]">
                <div>College Phone: 7845775188 / 7845776188</div>
                <div>College Email: admissions@srmmcet.edu.in</div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* CONTACT FORM SECTION */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-6 shadow-lg">
        <div className="border-b border-[var(--border-color)] pb-4 space-y-1">
          <h2 className="text-xl font-heading font-extrabold text-[var(--text-main)]">
            Send Us a Quick Query
          </h2>
          <p className="text-xs text-[var(--text-muted)] jb-mono">
            Submit a message directly to the symposium admin desk.
          </p>
        </div>

        {submittedSuccess ? (
          <div className="p-6 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] text-center space-y-3 jb-mono">
            <CheckCircle2 className="w-10 h-10 text-[var(--accent-emerald)] mx-auto" />
            <h3 className="font-heading font-bold text-lg text-[var(--accent-emerald)]">Message Received!</h3>
            <p className="text-xs text-[var(--text-muted)]">
              Thank you for reaching out. Our student coordinators will review your query shortly.
            </p>
            <button
              onClick={() => setSubmittedSuccess(false)}
              className="px-4 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-main)] jb-mono hover:border-[var(--brand-primary)] transition-all"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmitQuery} className="space-y-4">
            {errorMsg && (
              <div className="p-3 rounded-lg bg-[var(--accent-crimson-glow)] border border-[var(--accent-crimson)]/50 text-xs text-[var(--accent-crimson)] jb-mono">
                {errorMsg}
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
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)] jb-mono"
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
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)] jb-mono"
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
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)] jb-mono"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="px-7 py-3 rounded-xl bg-gradient-to-r from-[var(--brand-primary)] to-[#a07c1e] text-[#0d1017] font-extrabold text-xs jb-mono uppercase tracking-wider shadow-md hover:opacity-90 transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {submitting ? (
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

    </div>
  );
}

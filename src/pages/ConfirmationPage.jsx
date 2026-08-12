import React, { useState, useEffect, useRef } from 'react';
import { 
  CheckCircle2, Download, Printer, Calendar, MapPin, 
  Sparkles, AlertCircle, ArrowLeft, Copy, Check, Terminal, Crown, FileText
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { getRegistrationById } from '../services/dbService';
import srmmcetLogo from '../assets/srmmcet.png';
import srmLogo from '../assets/srm.png';

export default function ConfirmationPage({ confirmedRegistrationId, setActivePage }) {
  const [registration, setRegistration] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const ticketRef = useRef(null);

  useEffect(() => {
    async function loadReg() {
      if (!confirmedRegistrationId) {
        setLoading(false);
        return;
      }
      const data = await getRegistrationById(confirmedRegistrationId);
      setRegistration(data);
      setLoading(false);
    }
    loadReg();
  }, [confirmedRegistrationId]);

  const handleCopyId = () => {
    if (registration?.registration_number) {
      navigator.clipboard.writeText(registration.registration_number);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSaveToDevice = () => {
    if (!registration) return;
    try {
      const passData = {
        symposium: "TechXplosion'26",
        organizer: "Department of CSE, SRM MCET",
        registration_id: registration.registration_number || 'TX26-0001',
        participant: {
          name: registration.full_name,
          email: registration.email,
          phone: registration.phone,
          college: registration.college_name,
          department: registration.department,
          year: registration.year_of_study
        },
        tracks: registration.track,
        events: registration.events_selected,
        payment: {
          status: registration.payment_status,
          amount_paid: registration.amount_paid || registration.amount_due,
          reference: registration.payment_reference
        },
        venue: "Auditorium, SRM MCET, Madurai",
        symposium_date: "30/09/2026"
      };

      const jsonStr = JSON.stringify(passData, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `TechXplosion26_Pass_${registration.registration_number || 'Pass'}.json`;
      link.click();
      URL.revokeObjectURL(url);

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    } catch (e) {
      console.error('Download error:', e);
      alert('Could not save registration pass file.');
    }
  };

  if (loading) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center space-y-4 jb-mono">
        <Sparkles className="w-8 h-8 text-[var(--brand-primary)] animate-spin mx-auto" />
        <p className="text-xs font-semibold text-[var(--text-muted)]">Generating Your TechXplosion Pass...</p>
      </div>
    );
  }

  if (!registration) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center space-y-6 jb-mono">
        <AlertCircle className="w-12 h-12 text-[var(--brand-primary)] mx-auto" />
        <h2 className="text-2xl font-extrabold text-[var(--text-main)]">No Confirmation Record Found</h2>
        <p className="text-xs text-[var(--text-muted)]">
          Please complete your registration and payment first.
        </p>
        <button
          onClick={() => setActivePage('home')}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-[var(--brand-primary)] to-[#a07c1e] text-[#0d1017] font-bold text-xs jb-mono uppercase"
        >
          Return to Home Page
        </button>
      </div>
    );
  }

  // QR Payload String
  const qrPayload = JSON.stringify({
    reg_id: registration.registration_number || 'TX26-0001',
    name: registration.full_name,
    college: registration.college_name,
    ref: registration.payment_reference || 'MOCK_REF',
    status: 'PAID'
  });

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-8 print:py-0 print:px-0">
      
      {/* Top Controls Bar (hidden during print) */}
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <button
          onClick={() => setActivePage('home')}
          className="inline-flex items-center gap-2 text-xs font-bold text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors jb-mono"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleSaveToDevice}
            className="px-4 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)] text-xs font-bold jb-mono hover:border-[var(--brand-primary)] transition-all flex items-center gap-2"
          >
            {downloadSuccess ? (
              <>
                <Check className="w-4 h-4 text-[var(--accent-emerald)]" /> Pass Saved!
              </>
            ) : (
              <>
                <Download className="w-4 h-4 text-[var(--brand-primary)]" /> Save Pass (.json)
              </>
            )}
          </button>

          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[var(--brand-primary)] to-[#a07c1e] text-[#0d1017] text-xs font-bold jb-mono hover:opacity-90 transition-all flex items-center gap-2 shadow-sm"
          >
            <Printer className="w-4 h-4" /> Print / Save PDF Pass
          </button>
        </div>
      </div>

      {/* SUCCESS CONFIRMATION BANNER */}
      <div className="text-center space-y-3 print:hidden">
        <div className="w-16 h-16 rounded-full bg-[var(--accent-emerald-bg)] text-[var(--accent-emerald)] mx-auto flex items-center justify-center border border-[var(--accent-emerald)]/30 shadow-md">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="text-3xl font-extrabold text-[var(--text-main)]">
          Registration Confirmed!
        </h1>
        <p className="text-xs text-[var(--text-muted)] jb-mono">
          Thank you for registering for <strong>TechXplosion'26</strong>. Your official entry ticket pass is generated below.
        </p>
      </div>

      {/* VENUE WARNING NOTE */}
      <div className="p-4 rounded-xl bg-[var(--badge-bg)] border border-[var(--brand-primary)]/30 text-xs text-[var(--text-muted)] flex items-center gap-3 jb-mono print:hidden">
        <AlertCircle className="w-5 h-5 flex-shrink-0 text-[var(--brand-primary)]" />
        <div>
          <strong className="text-[var(--brand-primary)]">Venue Verification Notice:</strong> Present this pass (printed or digital with QR code) at the SRM MCET Auditorium reception desk on <strong>30/09/2026</strong> for entry verification and kit collection.
        </div>
      </div>

      {/* DIGITAL PASS / TICKET CARD */}
      <div 
        ref={ticketRef} 
        className="p-6 sm:p-10 rounded-3xl bg-[var(--bg-card)] border-2 border-[var(--brand-primary)]/40 space-y-8 relative overflow-hidden print:border print:shadow-none"
      >
        {/* Ticket Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[var(--border-color)] pb-6">
          <div className="flex items-center gap-3">
            <div className="bg-white p-1 rounded-full border border-amber-400/40 shadow-sm flex-shrink-0">
              <img src={srmmcetLogo} alt="SRM MCET" className="w-11 h-11 rounded-full object-contain" />
            </div>
            <div className="bg-white p-1 rounded-full border border-amber-400/40 shadow-sm flex-shrink-0">
              <img src={srmLogo} alt="SRM Group" className="w-9 h-9 rounded-full object-contain" />
            </div>
            <div>
              <span className="font-heading font-extrabold text-sm text-[var(--text-main)]">SRM MCET</span>
              <p className="text-[9px] text-[var(--brand-primary)] jb-mono font-bold uppercase tracking-widest">Dept of CSE</p>
            </div>
          </div>
          <div className="text-center sm:text-right jb-mono">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-emerald-bg)] text-[var(--accent-emerald)] text-xs font-bold uppercase tracking-wider mb-1 border border-[var(--accent-emerald)]/20">
              <Crown className="w-3 h-3" /> Official Entry Pass
            </span>
            <p className="text-xs text-[var(--text-muted)]">Symposium Date: 30 / 09 / 2026</p>
          </div>
        </div>

        {/* QR Code & Registration Number Highlight Box */}
        <div className="p-6 rounded-2xl bg-[var(--bg-card-subtle)] border-2 border-dashed border-[var(--brand-primary)]/40 text-center flex flex-col md:flex-row items-center justify-between gap-6 relative jb-mono">
          <div className="space-y-2 text-center md:text-left flex-grow">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Unique Registration ID
            </span>
            <div className="flex items-center justify-center md:justify-start gap-3">
              <span className="text-3xl sm:text-5xl font-extrabold jb-mono text-gradient-gold tracking-wider">
                {registration.registration_number || 'TX26-0001'}
              </span>
              <button
                onClick={handleCopyId}
                className="p-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors print:hidden"
                title="Copy ID"
              >
                {copied ? <Check className="w-5 h-5 text-[var(--accent-emerald)]" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
            <p className="text-[11px] text-[var(--text-muted)]">
              Status: <span className="text-[var(--accent-emerald)] font-bold uppercase">PAID & VERIFIED</span> • Ref: {registration.payment_reference || 'MOCK_REF'}
            </p>
          </div>

          {/* QR Code Box */}
          <div className="bg-white p-3 rounded-2xl border-2 border-[var(--brand-primary)]/50 shadow-md flex-shrink-0 flex flex-col items-center gap-1.5">
            <QRCodeSVG 
              value={qrPayload} 
              size={120} 
              level="H" 
              bgColor="#ffffff"
              fgColor="#0d1017"
            />
            <span className="text-[9px] font-bold text-slate-700 uppercase tracking-widest">Entry QR Code</span>
          </div>
        </div>

        {/* Participant Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs jb-mono">
          
          <div className="space-y-1">
            <span className="text-[var(--text-muted)] uppercase tracking-wider font-bold">Primary Participant</span>
            <p className="text-base font-extrabold text-[var(--text-main)]">{registration.full_name}</p>
            <p className="text-[var(--text-muted)]">{registration.email}</p>
            <p className="text-[var(--text-muted)]">Phone: {registration.phone}</p>
          </div>

          <div className="space-y-1">
            <span className="text-[var(--text-muted)] uppercase tracking-wider font-bold">Institution & Dept</span>
            <p className="text-sm font-bold text-[var(--text-main)]">{registration.college_name}</p>
            <p className="text-[var(--text-muted)]">{registration.department} ({registration.year_of_study})</p>
          </div>

          <div className="space-y-1">
            <span className="text-[var(--text-muted)] uppercase tracking-wider font-bold">Tracks Registered</span>
            <p className="text-sm font-bold text-[var(--brand-primary)]">{registration.track.join(', ')}</p>
          </div>

          <div className="space-y-1">
            <span className="text-[var(--text-muted)] uppercase tracking-wider font-bold">Selected Events</span>
            <p className="text-sm font-bold text-[var(--text-main)]">
              {registration.events_selected?.length ? registration.events_selected.join(', ') : 'AI Hackathon'}
            </p>
          </div>

        </div>

        {/* Team Members List if applicable */}
        {registration.is_team && registration.team_members?.length > 0 && (
          <div className="p-4 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] space-y-2 text-xs jb-mono">
            <span className="font-bold text-[var(--text-main)] uppercase tracking-wider text-[11px]">
              Team Members Included ({registration.team_members.length + 1} Total)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-[var(--text-muted)]">
              {registration.team_members.map((m, idx) => (
                <div key={idx} className="p-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)]">
                  <strong className="text-[var(--text-main)]">Member #{idx + 2}:</strong> {m.name} ({m.email || 'N/A'})
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Ticket Footer Bar */}
        <div className="pt-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)] jb-mono">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[var(--brand-primary)]" />
            <span>Auditorium, SRM MCET, Madurai</span>
          </div>
          <div className="text-[11px]">
            Amount Paid: <span className="font-bold text-[var(--brand-primary)]">₹{registration.amount_paid || registration.amount_due}</span>
          </div>
        </div>

      </div>

    </div>
  );
}

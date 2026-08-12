import React, { useState, useEffect } from 'react';
import { 
  CreditCard, ShieldCheck, CheckCircle2, AlertTriangle, ArrowLeft, RefreshCw, Lock, Sparkles, Terminal, Printer
} from 'lucide-react';
import { getRegistrationById, updatePaymentStatus } from '../services/dbService';
import { initiatePayment, verifyPayment } from '../services/paymentGateway';
import confetti from 'canvas-confetti';

export default function PaymentPage({ pendingRegistrationId, setActivePage, setConfirmedRegistrationId }) {
  const [registration, setRegistration] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    async function loadReg() {
      if (!pendingRegistrationId) {
        setLoading(false);
        return;
      }
      const data = await getRegistrationById(pendingRegistrationId);
      setRegistration(data);
      setLoading(false);
    }
    loadReg();
  }, [pendingRegistrationId]);

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#c9a84c', '#dbb95d', '#f0d878', '#a07c1e']
      });
    } catch (e) {
      console.warn('Confetti error:', e);
    }
  };

  const handlePrintPaymentCopy = () => {
    window.print();
  };

  const handlePayNow = async () => {
    if (!registration) return;
    setProcessingPayment(true);
    setErrorMessage(null);

    try {
      const result = await initiatePayment({
        registrationId: registration.id,
        fullName: registration.full_name,
        email: registration.email,
        phone: registration.phone,
        amount: registration.amount_due,
        forceFailure: simulateFailure
      });

      if (result.status === 'SUCCESS') {
        const verifyRes = await verifyPayment(result.paymentId);
        if (verifyRes.verified) {
          await updatePaymentStatus(registration.id, {
            payment_status: 'paid',
            payment_reference: result.paymentId
          });

          triggerConfetti();

          // STAYS ON CONFIRMATION PASS SCREEN — DOES NOT REDIRECT TO HOME!
          setConfirmedRegistrationId(registration.id);
          setTimeout(() => {
            setActivePage('confirmation');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }, 800);
        } else {
          setErrorMessage('Payment verification failed on server.');
          await updatePaymentStatus(registration.id, { payment_status: 'failed' });
        }
      } else {
        setErrorMessage(result.errorMessage || 'Payment was declined by bank.');
        await updatePaymentStatus(registration.id, { payment_status: 'failed' });
      }
    } catch (err) {
      console.error('Payment processing exception:', err);
      setErrorMessage('Payment gateway error occurred. Please try again.');
    } finally {
      setProcessingPayment(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center space-y-4 jb-mono">
        <RefreshCw className="w-8 h-8 text-[var(--brand-primary)] animate-spin mx-auto" />
        <p className="text-xs font-semibold text-[var(--text-muted)]">Loading Order Details...</p>
      </div>
    );
  }

  if (!registration) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center space-y-6 jb-mono">
        <AlertTriangle className="w-12 h-12 text-[var(--brand-primary)] mx-auto" />
        <h2 className="text-2xl font-extrabold text-[var(--text-main)]">Registration Order Not Found</h2>
        <p className="text-xs text-[var(--text-muted)]">
          No pending registration order was detected. Please fill out the registration form first.
        </p>
        <button
          onClick={() => setActivePage('register')}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-[var(--brand-primary)] to-[#a07c1e] text-[#0d1017] font-bold text-xs jb-mono uppercase"
        >
          Go to Registration Form
        </button>
      </div>
    );
  }

  const totalHeadcount = registration.is_team ? 1 + (registration.team_members?.length || 0) : 1;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-8 print:py-0 print:px-0">
      
      {/* Back button & Print Copy Button (hidden during print) */}
      <div className="flex items-center justify-between print:hidden">
        <button
          onClick={() => setActivePage('register')}
          className="inline-flex items-center gap-2 text-xs font-bold text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors jb-mono"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Registration Form
        </button>

        <button
          onClick={handlePrintPaymentCopy}
          className="px-4 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)] text-xs font-bold jb-mono hover:border-[var(--brand-primary)] transition-all flex items-center gap-2"
        >
          <Printer className="w-4 h-4 text-[var(--brand-primary)]" /> Print Payment Copy
        </button>
      </div>

      {/* Header */}
      <div className="text-center space-y-2 print:hidden">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--bg-card-subtle)] text-[var(--text-main)] text-xs font-bold border border-[var(--border-color)] jb-mono">
          <Lock className="w-3.5 h-3.5 text-[var(--accent-emerald)]" /> 256-bit Secure Gateway Checkout
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-main)]">
          Complete Payment
        </h1>
        <p className="text-xs text-[var(--text-muted)] jb-mono">
          Review your registration summary and complete payment to receive your TX26 Pass.
        </p>
      </div>

      {/* GATEWAY PLACEHOLDER NOTICE BOX */}
      <div className="p-4 rounded-xl bg-[var(--badge-bg)] border border-[var(--brand-primary)]/30 text-xs space-y-2 text-[var(--text-muted)] jb-mono print:hidden">
        <div className="flex items-center gap-2 font-bold text-[var(--brand-primary)]">
          <AlertTriangle className="w-4 h-4 flex-shrink-0" />
          <span>Placeholder Gateway Integration (Demo Mode)</span>
        </div>
        <p className="text-[11px] leading-relaxed">
          This payment page uses an isolated gateway service module (<code>src/services/paymentGateway.js</code>). In production, replacing this placeholder with Razorpay, PayU, or Instamojo takes under 5 minutes by adding your live <code>RAZORPAY_KEY_ID</code>.
        </p>
      </div>

      {/* ORDER SUMMARY CARD */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-6 shadow-lg">
        
        <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4">
          <div>
            <h3 className="font-heading font-extrabold text-lg text-[var(--text-main)]">
              {registration.full_name}
            </h3>
            <p className="text-xs text-[var(--text-muted)] jb-mono">
              {registration.college_name} • {registration.department} ({registration.year_of_study})
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-[var(--badge-bg)] text-[var(--brand-primary)] text-xs font-bold uppercase tracking-wider jb-mono">
            Pending Payment
          </span>
        </div>

        {/* Selected Tracks & Events */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--brand-primary)] jb-mono">
            Registration Details
          </h4>
          <div className="p-4 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] space-y-2 text-xs jb-mono">
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">Tracks Selected:</span>
              <span className="font-bold text-[var(--text-main)]">{registration.track.join(', ')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">Events Picked:</span>
              <span className="font-bold text-[var(--brand-primary)]">
                {registration.events_selected?.length ? registration.events_selected.join(', ') : 'None'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">Participation Mode:</span>
              <span className="font-bold text-[var(--text-main)]">
                {registration.is_team ? `Team (${totalHeadcount} Members)` : 'Individual'}
              </span>
            </div>
            {registration.is_team && registration.team_members?.length > 0 && (
              <div className="pt-2 border-t border-[var(--border-color)]">
                <span className="text-[var(--text-muted)] block mb-1">Team Members:</span>
                <ul className="list-disc list-inside text-[11px] text-[var(--text-muted)] space-y-0.5">
                  {registration.team_members.map((m, idx) => (
                    <li key={idx}>
                      <strong className="text-[var(--text-main)]">{m.name}</strong> ({m.email || 'No email'})
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Amount Breakdown */}
        <div className="p-5 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] space-y-2 text-xs jb-mono">
          <div className="flex justify-between">
            <span className="text-[var(--text-muted)]">Per Head Registration Fee</span>
            <span className="font-bold text-[var(--text-main)]">₹250.00</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--text-muted)]">Number of Registrants</span>
            <span className="font-bold text-[var(--text-main)]">× {totalHeadcount}</span>
          </div>
          <hr className="border-[var(--border-color)]" />
          <div className="flex justify-between items-center pt-1 text-sm font-extrabold">
            <span className="text-[var(--text-main)]">Total Amount Payable</span>
            <span className="text-2xl text-[var(--brand-primary)]">₹{registration.amount_due}</span>
          </div>
        </div>

        {/* Error notification if failed */}
        {errorMessage && (
          <div className="p-4 rounded-xl bg-[var(--accent-crimson-glow)] border border-[var(--accent-crimson)]/50 text-xs text-[var(--accent-crimson)] flex items-center gap-2 jb-mono">
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Testing failure toggle (hidden during print) */}
        <div className="p-3 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] flex items-center justify-between text-xs jb-mono print:hidden">
          <span className="text-[var(--text-muted)]">Simulate gateway failure response (for testing retry flow):</span>
          <input
            type="checkbox"
            checked={simulateFailure}
            onChange={(e) => setSimulateFailure(e.target.checked)}
            className="w-4 h-4 accent-[var(--accent-crimson)] rounded cursor-pointer"
          />
        </div>

        {/* Action Buttons (hidden during print) */}
        <div className="space-y-3 print:hidden">
          <button
            onClick={handlePayNow}
            disabled={processingPayment}
            className="w-full py-4.5 rounded-xl font-extrabold text-xs jb-mono uppercase tracking-[0.15em] bg-gradient-to-r from-[var(--brand-primary)] to-[#a07c1e] text-[#0d1017] shadow-xl hover:shadow-2xl glow-gold transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {processingPayment ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Processing Payment (₹{registration.amount_due})...</span>
              </>
            ) : (
              <>
                <CreditCard className="w-4 h-4" />
                <span>Pay Now ₹{registration.amount_due}</span>
              </>
            )}
          </button>

          <button
            onClick={handlePrintPaymentCopy}
            className="w-full py-3 rounded-xl font-bold text-xs jb-mono uppercase tracking-wider bg-[var(--bg-card-subtle)] border border-[var(--border-color)] text-[var(--text-main)] hover:border-[var(--brand-primary)] transition-all flex items-center justify-center gap-2"
          >
            <Printer className="w-4 h-4 text-[var(--brand-primary)]" /> Print Payment Copy
          </button>
        </div>

      </div>

    </div>
  );
}

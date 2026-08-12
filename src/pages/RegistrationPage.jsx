import React, { useState, useEffect } from 'react';
import { 
  CheckSquare, Square, User, Building, GraduationCap, Mail, Phone, 
  Users, UserPlus, Trash2, ArrowRight, ShieldCheck, AlertCircle, Sparkles, Code2, Trophy, Terminal
} from 'lucide-react';
import { createRegistration } from '../services/dbService';

export default function RegistrationPage({ setActivePage, setPendingRegistrationId, preselectedTrack }) {
  // Form State
  const [formData, setFormData] = useState({
    full_name: '',
    college_name: '',
    department: '',
    year_of_study: '3rd Year',
    email: '',
    phone: '',
    whatsapp: '',
    sameAsPhone: true,
    track1: true,
    track2: false,
    events_selected: ['Prompt War'],
    is_team: false,
    team_members: [], // [{ name: '', email: '' }]
    agreedTerms: false
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Sync preselected track from Home page
  useEffect(() => {
    if (preselectedTrack === 'Track 1') {
      setFormData(prev => ({ ...prev, track1: true, track2: false }));
    } else if (preselectedTrack === 'Track 2') {
      setFormData(prev => ({ ...prev, track1: false, track2: true, events_selected: ['AI Hackathon'] }));
    } else if (preselectedTrack === 'Both') {
      setFormData(prev => ({ ...prev, track1: true, track2: true }));
    }
  }, [preselectedTrack]);

  // Track 1 event lists
  const technicalEvents = [
    'Prompt War',
    'Code Jigsaw',
    'Clash of Code',
    'AI Video Creation',
    'Paper Palooza'
  ];

  const nonTechnicalEvents = [
    'IPL Auction',
    'Guess the Logo'
  ];

  // Headcount & Fee Calculation
  const totalHeadcount = formData.is_team ? 1 + formData.team_members.length : 1;
  const totalFee = 250 * totalHeadcount;

  // Input Handlers
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => {
      const next = { ...prev, [name]: type === 'checkbox' ? checked : value };
      if (name === 'phone' && prev.sameAsPhone) {
        next.whatsapp = value;
      }
      return next;
    });
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSameAsPhoneToggle = (e) => {
    const checked = e.target.checked;
    setFormData(prev => ({
      ...prev,
      sameAsPhone: checked,
      whatsapp: checked ? prev.phone : prev.whatsapp
    }));
  };

  const handleTrackToggle = (trackKey) => {
    setFormData(prev => {
      const nextTrack1 = trackKey === 'track1' ? !prev.track1 : prev.track1;
      const nextTrack2 = trackKey === 'track2' ? !prev.track2 : prev.track2;

      // Prevent deselecting both
      if (!nextTrack1 && !nextTrack2) {
        return prev;
      }

      let updatedEvents = [...prev.events_selected];
      if (nextTrack2 && !updatedEvents.includes('AI Hackathon')) {
        updatedEvents.push('AI Hackathon');
      } else if (!nextTrack2) {
        updatedEvents = updatedEvents.filter(e => e !== 'AI Hackathon');
      }

      return {
        ...prev,
        track1: nextTrack1,
        track2: nextTrack2,
        events_selected: updatedEvents
      };
    });
  };

  const handleEventCheck = (eventName) => {
    setFormData(prev => {
      const exists = prev.events_selected.includes(eventName);
      let updated = [];
      if (exists) {
        updated = prev.events_selected.filter(e => e !== eventName);
      } else {
        updated = [...prev.events_selected, eventName];
      }
      return { ...prev, events_selected: updated };
    });
  };

  // Team Member Dynamic Field Handlers
  const handleAddTeamMember = () => {
    if (formData.team_members.length >= 4) {
      alert('Maximum team size allowed is 5 members (Leader + 4 Members).');
      return;
    }
    setFormData(prev => ({
      ...prev,
      team_members: [...prev.team_members, { name: '', email: '' }]
    }));
  };

  const handleRemoveTeamMember = (index) => {
    setFormData(prev => {
      const updated = [...prev.team_members];
      updated.splice(index, 1);
      return { ...prev, team_members: updated };
    });
  };

  const handleTeamMemberChange = (index, field, value) => {
    setFormData(prev => {
      const updated = [...prev.team_members];
      updated[index][field] = value;
      return { ...prev, team_members: updated };
    });
  };

  // Validation
  const validateForm = () => {
    const errs = {};
    if (!formData.full_name.trim()) errs.full_name = 'Full name is required';
    if (!formData.college_name.trim()) errs.college_name = 'College name is required';
    if (!formData.department.trim()) errs.department = 'Department name is required';
    if (!formData.year_of_study) errs.year_of_study = 'Select your year of study';

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      errs.email = 'Enter a valid email address';
    }

    // Phone validation (10 digit Indian number)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      errs.phone = '10-digit phone number is required';
    } else if (!phoneRegex.test(formData.phone.trim().replace(/\D/g, ''))) {
      errs.phone = 'Enter a valid 10-digit Indian phone number';
    }

    // Track & Event validation
    if (formData.track1 && (!formData.events_selected || formData.events_selected.filter(e => e !== 'AI Hackathon').length === 0)) {
      errs.events = 'Select at least one specific event for Track 1';
    }

    // Team member validation
    if (formData.is_team) {
      formData.team_members.forEach((m, idx) => {
        if (!m.name.trim()) errs[`team_member_name_${idx}`] = `Member ${idx + 2} name is required`;
        if (m.email.trim() && !emailRegex.test(m.email.trim())) {
          errs[`team_member_email_${idx}`] = `Member ${idx + 2} email is invalid`;
        }
      });
    }

    if (!formData.agreedTerms) {
      errs.agreedTerms = 'You must agree to the symposium rules to proceed';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      const firstErr = document.querySelector('.form-error');
      if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setSubmitting(true);
    try {
      // Build selected tracks list
      const tracksList = [];
      if (formData.track1) tracksList.push('Track 1');
      if (formData.track2) tracksList.push('Track 2');

      const payload = {
        full_name: formData.full_name.trim(),
        college_name: formData.college_name.trim(),
        department: formData.department.trim(),
        year_of_study: formData.year_of_study,
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        whatsapp: formData.sameAsPhone ? formData.phone.trim() : (formData.whatsapp.trim() || formData.phone.trim()),
        track: tracksList,
        events_selected: formData.events_selected,
        is_team: formData.is_team,
        team_members: formData.is_team ? formData.team_members : [],
        amount_due: totalFee
      };

      const record = await createRegistration(payload);
      if (record && record.id) {
        setPendingRegistrationId(record.id);
        setActivePage('payment');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        alert('Could not save registration. Please try again.');
      }
    } catch (err) {
      console.error('Registration submit error:', err);
      alert('An error occurred during submission. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--badge-bg)] text-[var(--badge-text)] text-xs font-bold jb-mono border border-[var(--brand-primary)]/30">
          <Terminal className="w-3.5 h-3.5 text-[var(--brand-primary)]" /> registration_portal
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-main)]">
          Symposium Registration
        </h1>
        <p className="text-xs text-[var(--text-muted)] max-w-xl mx-auto jb-mono">
          Flat fee of ₹250 per participant. Complete your details below to reserve your entry pass.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* SECTION 1: PERSONAL & INSTITUTION DETAILS */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-6 shadow-lg">
          <div className="flex items-center gap-3 border-b border-[var(--border-color)] pb-4">
            <User className="w-5 h-5 text-[var(--brand-primary)]" />
            <h2 className="text-xl font-heading font-extrabold text-[var(--text-main)]">
              Participant Information
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[var(--text-main)] uppercase tracking-wider jb-mono">
                Full Name <span className="text-[var(--accent-crimson)]">*</span>
              </label>
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                placeholder="e.g. Ramesh Kumar"
                className={`w-full px-4 py-3 rounded-xl bg-[var(--bg-card-subtle)] border text-xs text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)] jb-mono ${
                  errors.full_name ? 'border-[var(--accent-crimson)] form-error' : 'border-[var(--border-color)]'
                }`}
              />
              {errors.full_name && <p className="text-xs text-[var(--accent-crimson)] font-medium jb-mono">{errors.full_name}</p>}
            </div>

            {/* College Name */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[var(--text-main)] uppercase tracking-wider jb-mono">
                College / Institution Name <span className="text-[var(--accent-crimson)]">*</span>
              </label>
              <input
                type="text"
                name="college_name"
                value={formData.college_name}
                onChange={handleChange}
                placeholder="e.g. SRM MCET Madurai"
                className={`w-full px-4 py-3 rounded-xl bg-[var(--bg-card-subtle)] border text-xs text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)] jb-mono ${
                  errors.college_name ? 'border-[var(--accent-crimson)] form-error' : 'border-[var(--border-color)]'
                }`}
              />
              {errors.college_name && <p className="text-xs text-[var(--accent-crimson)] font-medium jb-mono">{errors.college_name}</p>}
            </div>

            {/* Department */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[var(--text-main)] uppercase tracking-wider jb-mono">
                Department <span className="text-[var(--accent-crimson)]">*</span>
              </label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleChange}
                placeholder="e.g. Computer Science & Engineering"
                className={`w-full px-4 py-3 rounded-xl bg-[var(--bg-card-subtle)] border text-xs text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)] jb-mono ${
                  errors.department ? 'border-[var(--accent-crimson)] form-error' : 'border-[var(--border-color)]'
                }`}
              />
              {errors.department && <p className="text-xs text-[var(--accent-crimson)] font-medium jb-mono">{errors.department}</p>}
            </div>

            {/* Year of Study */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[var(--text-main)] uppercase tracking-wider jb-mono">
                Year of Study <span className="text-[var(--accent-crimson)]">*</span>
              </label>
              <select
                name="year_of_study"
                value={formData.year_of_study}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)] jb-mono"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </div>

            {/* Email Address */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[var(--text-main)] uppercase tracking-wider jb-mono">
                Email Address <span className="text-[var(--accent-crimson)]">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="ramesh@gmail.com"
                className={`w-full px-4 py-3 rounded-xl bg-[var(--bg-card-subtle)] border text-xs text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)] jb-mono ${
                  errors.email ? 'border-[var(--accent-crimson)] form-error' : 'border-[var(--border-color)]'
                }`}
              />
              {errors.email && <p className="text-xs text-[var(--accent-crimson)] font-medium jb-mono">{errors.email}</p>}
            </div>

            {/* Phone Number */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[var(--text-main)] uppercase tracking-wider jb-mono">
                Phone Number <span className="text-[var(--accent-crimson)]">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                maxLength="10"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                className={`w-full px-4 py-3 rounded-xl bg-[var(--bg-card-subtle)] border text-xs text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)] jb-mono ${
                  errors.phone ? 'border-[var(--accent-crimson)] form-error' : 'border-[var(--border-color)]'
                }`}
              />
              {errors.phone && <p className="text-xs text-[var(--accent-crimson)] font-medium jb-mono">{errors.phone}</p>}
            </div>

          </div>

          {/* WhatsApp Same as Phone toggle */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] jb-mono">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="sameAsPhone"
                checked={formData.sameAsPhone}
                onChange={handleSameAsPhoneToggle}
                className="w-4 h-4 accent-[var(--brand-primary)] rounded cursor-pointer"
              />
              <label htmlFor="sameAsPhone" className="text-xs font-semibold text-[var(--text-main)] cursor-pointer">
                WhatsApp number is same as Phone Number
              </label>
            </div>
            {!formData.sameAsPhone && (
              <input
                type="tel"
                name="whatsapp"
                maxLength="10"
                value={formData.whatsapp}
                onChange={handleChange}
                placeholder="WhatsApp Number"
                className="w-full sm:w-60 px-3 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-xs text-[var(--text-main)] jb-mono"
              />
            )}
          </div>
        </div>

        {/* SECTION 2: TRACK & EVENT SELECTION */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-6 shadow-lg">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4">
            <div className="flex items-center gap-3">
              <Code2 className="w-5 h-5 text-[var(--brand-primary)]" />
              <h2 className="text-xl font-heading font-extrabold text-[var(--text-main)]">
                Track & Event Selection
              </h2>
            </div>
            <span className="text-xs text-[var(--text-muted)] font-semibold jb-mono">Select Track 1, Track 2, or Both</span>
          </div>

          {/* Track selection checkboxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Track 1 Box */}
            <div 
              onClick={() => handleTrackToggle('track1')}
              className={`p-5 rounded-xl border-2 cursor-pointer transition-all ${
                formData.track1 
                  ? 'border-[var(--brand-primary)] bg-[var(--badge-bg)] glow-gold' 
                  : 'border-[var(--border-color)] bg-[var(--bg-card-subtle)] opacity-70'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {formData.track1 ? (
                    <CheckSquare className="w-5 h-5 text-[var(--brand-primary)]" />
                  ) : (
                    <Square className="w-5 h-5 text-[var(--text-muted)]" />
                  )}
                  <span className="font-heading font-extrabold text-base text-[var(--text-main)]">Track 1</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--badge-bg)] text-[var(--brand-primary)] text-[10px] font-bold jb-mono">
                  Tech & Non-Tech
                </span>
              </div>
              <p className="text-xs text-[var(--text-muted)] mt-2">
                Access to 5 Technical Competitions & 2 Non-Technical Events.
              </p>
            </div>

            {/* Track 2 Box */}
            <div 
              onClick={() => handleTrackToggle('track2')}
              className={`p-5 rounded-xl border-2 cursor-pointer transition-all ${
                formData.track2 
                  ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-glow)] glow-crimson' 
                  : 'border-[var(--border-color)] bg-[var(--bg-card-subtle)] opacity-70'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {formData.track2 ? (
                    <CheckSquare className="w-5 h-5 text-[var(--accent-crimson)]" />
                  ) : (
                    <Square className="w-5 h-5 text-[var(--text-muted)]" />
                  )}
                  <span className="font-heading font-extrabold text-base text-[var(--text-main)]">Track 2</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-crimson-glow)] text-[var(--accent-crimson)] text-[10px] font-bold jb-mono">
                  AI Hackathon
                </span>
              </div>
              <p className="text-xs text-[var(--text-muted)] mt-2">
                "Innovate • Build • Impact" AI Prototype Challenge.
              </p>
            </div>

          </div>

          {/* If Track 1 is checked -> Display Event Multi-select checklists */}
          {formData.track1 && (
            <div className="p-5 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] space-y-5">
              
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--brand-primary)] mb-3 jb-mono">
                  Technical Events (Select one or more)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 jb-mono">
                  {technicalEvents.map(evt => {
                    const isChecked = formData.events_selected.includes(evt);
                    return (
                      <div
                        key={evt}
                        onClick={() => handleEventCheck(evt)}
                        className={`p-3 rounded-xl border cursor-pointer flex items-center gap-2.5 text-xs font-semibold transition-all ${
                          isChecked
                            ? 'border-[var(--brand-primary)] bg-[var(--bg-card)] text-[var(--brand-primary)] shadow-sm'
                            : 'border-[var(--border-color)] text-[var(--text-muted)] hover:border-[var(--brand-primary)]/50'
                        }`}
                      >
                        {isChecked ? <CheckSquare className="w-4 h-4 text-[var(--brand-primary)]" /> : <Square className="w-4 h-4" />}
                        <span>{evt}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--accent-crimson)] mb-3 jb-mono">
                  Non-Technical Events (Select one or more)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 jb-mono">
                  {nonTechnicalEvents.map(evt => {
                    const isChecked = formData.events_selected.includes(evt);
                    return (
                      <div
                        key={evt}
                        onClick={() => handleEventCheck(evt)}
                        className={`p-3 rounded-xl border cursor-pointer flex items-center gap-2.5 text-xs font-semibold transition-all ${
                          isChecked
                            ? 'border-[var(--accent-crimson)] bg-[var(--bg-card)] text-[var(--accent-crimson)] shadow-sm'
                            : 'border-[var(--border-color)] text-[var(--text-muted)] hover:border-[var(--accent-crimson)]/50'
                        }`}
                      >
                        {isChecked ? <CheckSquare className="w-4 h-4 text-[var(--accent-crimson)]" /> : <Square className="w-4 h-4" />}
                        <span>{evt}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {errors.events && <p className="text-xs text-[var(--accent-crimson)] font-bold jb-mono">{errors.events}</p>}
            </div>
          )}

          {/* If Track 2 is checked -> Display AI Hackathon Confirmation Notice */}
          {formData.track2 && (
            <div className="p-4 rounded-xl bg-[var(--accent-crimson-glow)] border border-[var(--accent-crimson)]/30 text-xs text-[var(--text-main)] flex items-center gap-3 jb-mono">
              <Sparkles className="w-5 h-5 text-[var(--accent-crimson)] flex-shrink-0" />
              <div>
                <span className="font-bold text-[var(--accent-crimson)]">AI Hackathon Selected:</span> You are registered for the AI Hackathon track ("Innovate • Build • Impact"). Mentors and problem statements will be assigned on-site.
              </div>
            </div>
          )}

        </div>

        {/* SECTION 3: TEAM / INDIVIDUAL REGISTRATION */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-6 shadow-lg">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-[var(--brand-primary)]" />
              <h2 className="text-xl font-heading font-extrabold text-[var(--text-main)]">
                Participation Type
              </h2>
            </div>

            {/* Toggle Switch */}
            <div className="flex items-center p-1 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] jb-mono">
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, is_team: false, team_members: [] }))}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  !formData.is_team ? 'bg-[var(--brand-primary)] text-[#0d1017] shadow-sm' : 'text-[var(--text-muted)]'
                }`}
              >
                Individual
              </button>
              <button
                type="button"
                onClick={() => {
                  setFormData(prev => ({
                    ...prev,
                    is_team: true,
                    team_members: prev.team_members.length ? prev.team_members : [{ name: '', email: '' }]
                  }));
                }}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  formData.is_team ? 'bg-[var(--brand-primary)] text-[#0d1017] shadow-sm' : 'text-[var(--text-muted)]'
                }`}
              >
                Team Registration
              </button>
            </div>
          </div>

          {/* Repeatable Team Member Fields */}
          {formData.is_team && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[var(--text-muted)]">
                  Primary registrant ({formData.full_name || 'You'}) is the <strong>Team Leader (Participant 1)</strong>. Add additional team members below:
                </p>
                <button
                  type="button"
                  onClick={handleAddTeamMember}
                  className="px-3.5 py-1.5 rounded-xl bg-[var(--brand-primary)] text-[#0d1017] text-xs font-bold jb-mono hover:opacity-90 transition-all flex items-center gap-1.5"
                >
                  <UserPlus className="w-3.5 h-3.5" /> Add Member
                </button>
              </div>

              {formData.team_members.map((member, index) => (
                <div key={index} className="p-4 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] space-y-3 jb-mono">
                  <div className="flex items-center justify-between text-xs font-bold text-[var(--text-main)]">
                    <span>Member #{index + 2}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTeamMember(index)}
                      className="text-[var(--accent-crimson)] hover:opacity-70 transition-colors p-1"
                      title="Remove Member"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="text"
                        placeholder={`Member ${index + 2} Full Name *`}
                        value={member.name}
                        onChange={(e) => handleTeamMemberChange(index, 'name', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:ring-1 focus:ring-[var(--brand-primary)] jb-mono"
                      />
                      {errors[`team_member_name_${index}`] && (
                        <p className="text-[10px] text-[var(--accent-crimson)] mt-1 font-semibold">{errors[`team_member_name_${index}`]}</p>
                      )}
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder={`Member ${index + 2} Email (Optional)`}
                        value={member.email}
                        onChange={(e) => handleTeamMemberChange(index, 'email', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-xs text-[var(--text-main)] focus:outline-none focus:ring-1 focus:ring-[var(--brand-primary)] jb-mono"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Fee Calculation Summary Box */}
          <div className="p-5 rounded-xl bg-[var(--bg-card-subtle)] border border-[var(--border-color)] flex items-center justify-between gap-4 jb-mono">
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-[var(--brand-primary)] uppercase tracking-wider">Total Headcount & Fee</span>
              <p className="text-xs text-[var(--text-muted)]">
                ₹250 × {totalHeadcount} participant{totalHeadcount > 1 ? 's' : ''}
              </p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-extrabold text-[var(--brand-primary)]">₹{totalFee}</span>
            </div>
          </div>

        </div>

        {/* SECTION 4: TERMS & SUBMIT */}
        <div className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-6 shadow-lg">
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="agreedTerms"
              checked={formData.agreedTerms}
              onChange={(e) => {
                setFormData(prev => ({ ...prev, agreedTerms: e.target.checked }));
                if (errors.agreedTerms) setErrors(prev => ({ ...prev, agreedTerms: null }));
              }}
              className="w-5 h-5 accent-[var(--brand-primary)] rounded mt-0.5 cursor-pointer"
            />
            <label htmlFor="agreedTerms" className="text-xs text-[var(--text-main)] cursor-pointer leading-relaxed">
              I agree to the rules and guidelines of <strong>TechXplosion'26</strong> and confirm that all details provided above are accurate and true.
            </label>
          </div>
          {errors.agreedTerms && <p className="text-xs text-[var(--accent-crimson)] font-bold jb-mono">{errors.agreedTerms}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4.5 rounded-xl font-extrabold text-xs jb-mono uppercase tracking-[0.15em] bg-gradient-to-r from-[var(--brand-primary)] to-[#a07c1e] text-[#0d1017] shadow-xl hover:shadow-2xl glow-gold transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {submitting ? (
              <span>Saving Registration...</span>
            ) : (
              <>
                <span>Proceed to Payment (₹{totalFee})</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

      </form>

    </div>
  );
}

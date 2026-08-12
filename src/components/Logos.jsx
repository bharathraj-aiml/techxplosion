import React from 'react';
import srmmcetLogo from '../assets/srmmcet.png';
import srmLogo from '../assets/srm.png';
import acseLogo from '../assets/cybriaassocaitionofcse.png';
import secLogo from '../assets/softwareevolutionclub.png';
import csiLogo from '../assets/computersocietyofindia.jpg';
import iicLogo from '../assets/institutionsinnovationcouncil.png';

/**
 * Real credential logo components using actual images from assets folder.
 * White circular container around SRM logos ensures pristine original symbol visibility in dark mode.
 */

export function SrmMcetLogo({ size = 'md' }) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20'
  };

  const srmSizeClasses = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  return (
    <div className="flex items-center gap-3">
      {/* White container prevents dark mode transparency color degradation */}
      <div className="flex items-center gap-2">
        <div className="bg-white p-0.5 rounded-full shadow-md ring-2 ring-[var(--brand-primary)]/40 flex-shrink-0">
          <img 
            src={srmmcetLogo} 
            alt="SRM MCET Symbol" 
            className={`${sizeClasses[size]} rounded-full object-contain`} 
          />
        </div>
        <div className="bg-white p-0.5 rounded-full shadow-md ring-1 ring-amber-400/40 flex-shrink-0">
          <img 
            src={srmLogo} 
            alt="SRM Group Seal" 
            className={`${srmSizeClasses[size]} rounded-full object-contain`} 
          />
        </div>
      </div>
      <div className="flex flex-col text-left leading-tight">
        <span className="font-extrabold tracking-wider text-sm text-[var(--text-main)] font-heading">SRM MCET</span>
        <span className="text-[9px] uppercase tracking-widest text-[var(--brand-primary)] font-bold jb-mono">Dept of CSE</span>
      </div>
    </div>
  );
}

export function SrmGroupLogo({ size = 'md' }) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14'
  };
  return (
    <div className="bg-white p-0.5 rounded-full shadow-sm ring-1 ring-amber-400/30 flex-shrink-0 inline-block">
      <img 
        src={srmLogo} 
        alt="SRM Group Logo" 
        className={`${sizeClasses[size]} object-contain rounded-full`} 
      />
    </div>
  );
}

export function AcseLogo({ size = 'sm' }) {
  const sizeClasses = { sm: 'w-7 h-7', md: 'w-9 h-9' };
  return (
    <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white/95 border border-[var(--border-color)] shadow-sm" title="Cybria Association of CSE (ACSE)">
      <img src={acseLogo} alt="ACSE" className={`${sizeClasses[size]} rounded-full object-cover`} />
      <span className="text-[10px] font-bold text-slate-800 jb-mono hidden sm:inline">ACSE</span>
    </div>
  );
}

export function SoftwareEvolutionClubLogo({ size = 'sm' }) {
  const sizeClasses = { sm: 'w-7 h-7', md: 'w-9 h-9' };
  return (
    <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white/95 border border-[var(--border-color)] shadow-sm" title="Software Evolution Club">
      <img src={secLogo} alt="Software Evolution Club" className={`${sizeClasses[size]} rounded-full object-cover`} />
      <span className="text-[10px] font-bold text-slate-800 jb-mono hidden sm:inline">SEC</span>
    </div>
  );
}

export function CsiLogo({ size = 'sm' }) {
  const sizeClasses = { sm: 'w-7 h-7', md: 'w-9 h-9' };
  return (
    <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white/95 border border-[var(--border-color)] shadow-sm" title="Computer Society of India (Est. 1965)">
      <img src={csiLogo} alt="Computer Society of India" className={`${sizeClasses[size]} rounded-full object-cover`} />
      <span className="text-[10px] font-bold text-slate-800 jb-mono hidden sm:inline">CSI</span>
    </div>
  );
}

export function IicLogo({ size = 'sm' }) {
  const sizeClasses = { sm: 'w-7 h-7', md: 'w-9 h-9' };
  return (
    <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white/95 border border-[var(--border-color)] shadow-sm" title="Institution's Innovation Council (MoE Initiative)">
      <img src={iicLogo} alt="Institution's Innovation Council" className={`${sizeClasses[size]} rounded-full object-cover`} />
      <span className="text-[10px] font-bold text-slate-800 jb-mono hidden sm:inline">IIC</span>
    </div>
  );
}

export function HeaderClubLogosBar() {
  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      <AcseLogo />
      <SoftwareEvolutionClubLogo />
      <CsiLogo />
      <IicLogo />
    </div>
  );
}

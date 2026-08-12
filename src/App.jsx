import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import RegistrationPage from './pages/RegistrationPage';
import PaymentPage from './pages/PaymentPage';
import ConfirmationPage from './pages/ConfirmationPage';

export default function App() {
  // Theme state (persistent across sessions)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('tx26_theme') || 'dark';
  });

  // Active page routing: 'home' | 'about' | 'tracks' | 'schedule' | 'contact' | 'register' | 'payment' | 'confirmation'
  const [activePage, setActivePage] = useState('home');

  // Registration & Payment state transitions
  const [pendingRegistrationId, setPendingRegistrationId] = useState(null);
  const [confirmedRegistrationId, setConfirmedRegistrationId] = useState(null);
  const [preselectedTrack, setPreselectedTrack] = useState(null);

  // Apply theme class to document root
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('tx26_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // PUBLIC WEBSITE LAYOUT (Navbar + Page Content + Footer)
  const renderPage = () => {
    switch (activePage) {
      case 'home':
      case 'about':
      case 'tracks':
      case 'schedule':
      case 'contact':
        return (
          <HomePage 
            activeSection={activePage} 
            setActivePage={setActivePage} 
            setPreselectedTrack={setPreselectedTrack} 
          />
        );
      case 'register':
        return (
          <RegistrationPage
            setActivePage={setActivePage}
            setPendingRegistrationId={setPendingRegistrationId}
            preselectedTrack={preselectedTrack}
          />
        );
      case 'payment':
        return (
          <PaymentPage
            pendingRegistrationId={pendingRegistrationId}
            setActivePage={setActivePage}
            setConfirmedRegistrationId={setConfirmedRegistrationId}
          />
        );
      case 'confirmation':
        return (
          <ConfirmationPage
            confirmedRegistrationId={confirmedRegistrationId}
            setActivePage={setActivePage}
          />
        );
      default:
        return (
          <HomePage 
            activeSection="home" 
            setActivePage={setActivePage} 
            setPreselectedTrack={setPreselectedTrack} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-body text-main transition-colors duration-300">
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer setActivePage={setActivePage} />
    </div>
  );
}

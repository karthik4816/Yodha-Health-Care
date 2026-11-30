import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from './Logo';
import { translations } from '../../utils/translations';
import {
  Calendar,
  PhoneCall,
  User,
  ShieldCheck,
  Globe,
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  LogOut,
  LayoutDashboard,
  FileText
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    activeView,
    setActiveView,
    theme,
    toggleTheme,
    language,
    setLanguage,
    currentUser,
    userRole,
    logout,
    startBooking,
    setPatientAuthModalOpen,
    setAdminAuthModalOpen,
    setEmergencyModalOpen
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const t = translations[language] || translations.en;

  const navLinks = [
    { id: 'home', label: t.home },
    { id: 'about', label: t.about },
    { id: 'doctors', label: t.doctors },
    { id: 'specialities', label: t.specialities },
    { id: 'services', label: t.services },
    { id: 'contact', label: t.contact },
  ];

  const handleNavClick = (viewId: string) => {
    setActiveView(viewId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Luxury Announcement & Emergency Ribbon */}
      <div className="bg-midnight-950 border-b border-navy-border/40 text-[12px] px-4 sm:px-8 py-1.5 flex items-center justify-between text-slate-300">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setEmergencyModalOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/40 hover:bg-rose-500/30 transition-all font-semibold tracking-wide animate-pulse"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
            <PhoneCall className="w-3 h-3" />
            <span>24/7 Trauma Hotline: +91 99000 88000</span>
          </button>
          <div className="hidden lg:flex items-center gap-3 text-slate-400">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-glow" /> JCI & NABH Accredited Center of Excellence
            </span>
            <span>•</span>
            <span className="text-gold-champagne font-medium">Robotic Surgery Hub</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1.5 px-2 py-0.5 rounded hover:bg-navy-surface transition-colors text-slate-300"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-glow" />
              <span className="uppercase text-[11px] font-semibold">{language}</span>
              <ChevronDown className="w-3 h-3" />
            </button>
            {langDropdownOpen && (
              <div className="absolute right-0 mt-1 w-32 rounded-xl bg-midnight-900 border border-slate-700 shadow-2xl py-1 z-50">
                {[
                  { code: 'en', label: 'English' },
                  { code: 'es', label: 'Español' },
                  { code: 'hi', label: 'हिन्दी' },
                  { code: 'te', label: 'తెలుగు' }
                ].map(item => (
                  <button
                    key={item.code}
                    onClick={() => {
                      setLanguage(item.code as any);
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs hover:bg-royal-500/20 transition-colors flex items-center justify-between ${
                      language === item.code ? 'text-cyan-glow font-bold' : 'text-slate-300'
                    }`}
                  >
                    <span>{item.label}</span>
                    {language === item.code && <span className="w-1.5 h-1.5 rounded-full bg-cyan-glow" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-1 rounded-lg hover:bg-navy-surface transition-colors text-slate-300 hover:text-cyan-glow"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5 text-slate-300" />}
          </button>

          {/* Discreet Admin Login Link if not logged in as admin */}
          {userRole !== 'admin' && (
            <button
              onClick={() => setAdminAuthModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-cyan-glow transition-colors ml-2"
            >
              <ShieldCheck className="w-3 h-3 text-royal-400" />
              <span>Admin Portal</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Glassmorphic Navigation Bar */}
      <nav className="glass-nav px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Logo */}
          <Logo size="md" />

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map(link => {
              const isActive = activeView === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-cyan-glow font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-royal-500/10'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-royal-500 via-cyan-glow to-royal-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-3">
            {/* User status / profile */}
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-navy-surface border border-slate-700 hover:border-cyan-glow/50 transition-all text-sm text-slate-200"
                >
                  <img
                    src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
                    alt={currentUser.name}
                    className="w-7 h-7 rounded-full object-cover border border-cyan-glow/40"
                  />
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-bold leading-tight truncate max-w-[110px]">{currentUser.name}</span>
                    <span className="text-[10px] font-medium text-cyan-glow uppercase tracking-wider">
                      {userRole === 'admin' ? 'Administrator' : 'Patient'}
                    </span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-midnight-900 border border-slate-700 shadow-2xl py-2 z-50 text-slate-200">
                    <div className="px-4 py-2 border-b border-slate-800">
                      <p className="text-xs text-slate-400">Signed in as</p>
                      <p className="text-sm font-semibold truncate text-white">{currentUser.email}</p>
                    </div>

                    {userRole === 'patient' && (
                      <>
                        <button
                          onClick={() => {
                            setActiveView('patient-dashboard');
                            setUserDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-2.5 text-xs hover:bg-royal-500/20 transition-colors flex items-center gap-2.5 text-slate-200 hover:text-white"
                        >
                          <LayoutDashboard className="w-4 h-4 text-cyan-glow" />
                          <span>Patient Dashboard</span>
                        </button>
                        <button
                          onClick={() => {
                            setActiveView('patient-dashboard');
                            setUserDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-2.5 text-xs hover:bg-royal-500/20 transition-colors flex items-center gap-2.5 text-slate-200 hover:text-white"
                        >
                          <FileText className="w-4 h-4 text-royal-400" />
                          <span>Medical Records & Slips</span>
                        </button>
                      </>
                    )}

                    {userRole === 'admin' && (
                      <button
                        onClick={() => {
                          setActiveView('admin-dashboard');
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2.5 text-xs hover:bg-royal-500/20 transition-colors flex items-center gap-2.5 text-slate-200 hover:text-white"
                      >
                        <ShieldCheck className="w-4 h-4 text-amber-400" />
                        <span>Executive Command Center</span>
                      </button>
                    )}

                    <div className="border-t border-slate-800 my-1" />

                    <button
                      onClick={() => {
                        logout();
                        setUserDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-rose-500/20 text-rose-300 hover:text-rose-200 transition-colors flex items-center gap-2.5"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setPatientAuthModalOpen(true)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-slate-200 hover:text-white hover:bg-navy-surface transition-all border border-slate-700/60"
              >
                <User className="w-4 h-4 text-cyan-glow" />
                <span>{t.login}</span>
              </button>
            )}

            {/* Highlighted Book Appointment CTA */}
            <button
              onClick={() => startBooking()}
              className="relative group px-5 py-2.5 rounded-xl font-semibold text-sm text-white overflow-hidden shadow-glow-blue transition-all duration-300 hover:scale-[1.03] active:scale-95"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-royal-600 via-royal-500 to-cyan-glow group-hover:from-royal-500 group-hover:to-cyan-accent transition-all duration-300" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-white transition-opacity duration-300" />
              <div className="relative flex items-center gap-2">
                <Calendar className="w-4 h-4 text-cyan-subtle" />
                <span>{t.bookAppointment}</span>
              </div>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => startBooking()}
              className="px-3 py-1.5 rounded-lg bg-royal-600 text-white text-xs font-semibold flex items-center gap-1 shadow-md"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-navy-surface border border-slate-700 text-slate-300"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-down Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-midnight-950/95 border-b border-slate-800 px-6 py-6 space-y-4 backdrop-blur-2xl">
          <div className="flex flex-col space-y-2">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left py-2.5 px-3 rounded-lg text-sm font-medium ${
                  activeView === link.id
                    ? 'bg-royal-600/30 text-cyan-glow font-bold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="border-t border-slate-800 pt-4 flex flex-col gap-3">
            {currentUser ? (
              <>
                <button
                  onClick={() => {
                    setActiveView(userRole === 'admin' ? 'admin-dashboard' : 'patient-dashboard');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-navy-surface border border-slate-700 text-white font-semibold text-sm flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <LayoutDashboard className="w-4 h-4 text-cyan-glow" />
                    <span>{userRole === 'admin' ? 'Admin Command Center' : 'Patient Portal'}</span>
                  </div>
                  <span className="text-xs text-cyan-glow">Open</span>
                </button>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2 px-4 rounded-xl text-rose-400 font-semibold text-xs border border-rose-500/30 text-center"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setPatientAuthModalOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="py-2.5 px-3 rounded-xl bg-navy-surface border border-slate-700 text-white font-semibold text-xs text-center"
                >
                  Patient Login
                </button>
                <button
                  onClick={() => {
                    setAdminAuthModalOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="py-2.5 px-3 rounded-xl bg-midnight-900 border border-royal-500/40 text-cyan-glow font-semibold text-xs text-center"
                >
                  Admin Portal
                </button>
              </div>
            )}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                startBooking();
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-royal-600 to-cyan-glow text-white font-bold text-sm text-center shadow-lg"
            >
              {t.bookAppointment}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

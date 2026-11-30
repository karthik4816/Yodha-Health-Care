import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User, Lock, Mail, Phone, Eye, EyeOff, ShieldCheck, X, Sparkles, Check } from 'lucide-react';

export const PatientAuthModal: React.FC = () => {
  const {
    patientAuthModalOpen,
    setPatientAuthModalOpen,
    loginAsPatient,
    registerPatient,
    setActiveView,
    addToast
  } = useApp();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Login state
  const [loginIdentifier, setLoginIdentifier] = useState('patient@yodha.com');
  const [loginPassword, setLoginPassword] = useState('password123');

  // Register state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');

  if (!patientAuthModalOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginIdentifier || !loginPassword) {
      addToast('Input Required', 'Please enter your email and password.', 'warning');
      return;
    }
    const success = loginAsPatient(loginIdentifier, loginPassword);
    if (success) {
      setPatientAuthModalOpen(false);
      setActiveView('patient-dashboard');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPassword) {
      addToast('Missing Fields', 'Please complete all required fields.', 'warning');
      return;
    }
    const success = registerPatient(regName, regEmail, regPhone, regPassword);
    if (success) {
      setPatientAuthModalOpen(false);
      setActiveView('patient-dashboard');
    }
  };

  const handleDemoFill = () => {
    setLoginIdentifier('patient@yodha.com');
    setLoginPassword('password123');
    addToast('Demo Credentials Filled', 'Click "Sign In" to access patient health records.', 'info');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-md bg-midnight-900 border border-royal-500/40 rounded-3xl shadow-2xl overflow-hidden text-left">
        {/* Header Ribbon */}
        <div className="bg-midnight-950 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-royal-600/20 border border-cyan-glow/40 flex items-center justify-center text-cyan-glow">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Patient Health Portal</h3>
              <p className="text-[10px] text-slate-400">Encrypted Electronic Health Records</p>
            </div>
          </div>
          <button
            onClick={() => setPatientAuthModalOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Toggle: Login vs Register */}
        <div className="p-6">
          <div className="flex rounded-xl bg-midnight-950 p-1 border border-slate-800 mb-6">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                mode === 'login'
                  ? 'bg-royal-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode('register')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                mode === 'register'
                  ? 'bg-royal-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              New Patient Registration
            </button>
          </div>

          {mode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Email or Registered Mobile Number
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    value={loginIdentifier}
                    onChange={e => setLoginIdentifier(e.target.value)}
                    placeholder="patient@yodha.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy-surface border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-glow"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-300">Password</label>
                  <button
                    type="button"
                    onClick={() => addToast('Password Reset', 'A reset link has been dispatched to your email.', 'info')}
                    className="text-[11px] text-cyan-glow hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={e => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-navy-surface border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-glow"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-slate-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={e => setRememberMe(e.target.checked)}
                    className="rounded border-slate-700 text-royal-600 focus:ring-0 bg-navy-surface"
                  />
                  <span>Remember my session</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-royal-600 to-cyan-glow text-white font-bold text-sm shadow-glow-blue hover:brightness-110 transition-all mt-2"
              >
                Sign In to Patient Portal
              </button>

              {/* 1-Click Demo Account Quick Fill */}
              <button
                type="button"
                onClick={handleDemoFill}
                className="w-full py-2 rounded-xl bg-navy-surface border border-royal-500/30 text-xs text-cyan-glow font-semibold hover:border-cyan-glow/60 transition-colors flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>1-Click Fill Demo Patient Credentials</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Full Legal Name *
                </label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={e => setRegName(e.target.value)}
                  placeholder="e.g. Radhika Sharma"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-navy-surface border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-glow"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={e => setRegEmail(e.target.value)}
                  placeholder="radhika@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-navy-surface border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-glow"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Mobile Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={regPhone}
                  onChange={e => setRegPhone(e.target.value)}
                  placeholder="+91 98765 00000"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-navy-surface border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-glow"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Create Secure Password *
                </label>
                <input
                  type="password"
                  required
                  value={regPassword}
                  onChange={e => setRegPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-navy-surface border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-glow"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-royal-600 to-cyan-glow text-white font-bold text-sm shadow-glow-blue hover:brightness-110 transition-all"
                >
                  Create Patient Account
                </button>
              </div>
            </form>
          )}

          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-center gap-2 text-[11px] text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-glow" />
            <span>256-bit SSL Medical Grade Encryption</span>
          </div>
        </div>
      </div>
    </div>
  );
};

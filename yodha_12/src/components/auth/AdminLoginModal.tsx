import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldAlert, Lock, Mail, KeyRound, X, Sparkles, AlertTriangle } from 'lucide-react';

export const AdminLoginModal: React.FC = () => {
  const { adminAuthModalOpen, setAdminAuthModalOpen, loginAsAdmin, addToast } = useApp();

  const [adminEmail, setAdminEmail] = useState('admin@yodha.com');
  const [adminPassword, setAdminPassword] = useState('YodhaAdmin#2026');
  const [securityPin, setSecurityPin] = useState('9821');

  if (!adminAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminEmail || !adminPassword) {
      addToast('Input Required', 'Please provide administrator credentials.', 'warning');
      return;
    }
    const success = loginAsAdmin(adminEmail, adminPassword, securityPin);
    if (success) {
      setAdminAuthModalOpen(false);
    }
  };

  const handleFillDemo = () => {
    setAdminEmail('admin@yodha.com');
    setAdminPassword('YodhaAdmin#2026');
    setSecurityPin('9821');
    addToast('Admin Credentials Pre-filled', 'Tap "Authorize Access" to enter Command Center.', 'info');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-md bg-midnight-950 border-2 border-royal-600/50 rounded-3xl shadow-2xl overflow-hidden text-left">
        {/* Security Warning Beacon */}
        <div className="bg-gradient-to-r from-navy-surface via-royal-700 to-midnight-900 border-b border-royal-500/30 px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-royal-500/20 border border-cyan-glow/40 flex items-center justify-center text-cyan-glow">
              <ShieldAlert className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-tight">Executive Command Access</h3>
              <p className="text-[10px] text-slate-300">Administrative Governance Portal</p>
            </div>
          </div>
          <button
            onClick={() => setAdminAuthModalOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2.5">
            <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400" />
            <span>Authorized Medical Directors & System Administrators Only.</span>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              Admin Enterprise ID
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={adminEmail}
                onChange={e => setAdminEmail(e.target.value)}
                placeholder="admin@yodha.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-midnight-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-glow"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              Command Master Key
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={adminPassword}
                onChange={e => setAdminPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-midnight-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-glow"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              2FA Security Token / PIN
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={securityPin}
                onChange={e => setSecurityPin(e.target.value)}
                placeholder="9821"
                maxLength={6}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-midnight-900 border border-slate-700 text-sm font-mono text-cyan-glow focus:outline-none focus:border-cyan-glow"
              />
            </div>
          </div>

          <div className="pt-2 space-y-2.5">
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-royal-600 via-royal-500 to-cyan-glow text-white font-bold text-sm shadow-glow-blue hover:brightness-110 transition-all"
            >
              Authorize & Enter Command Center
            </button>

            <button
              type="button"
              onClick={handleFillDemo}
              className="w-full py-2 rounded-xl bg-midnight-900 border border-royal-500/30 text-xs text-cyan-glow font-semibold hover:border-cyan-glow/60 transition-colors flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>1-Click Fill Authorized Admin Credentials</span>
            </button>
          </div>
        </form>

        <div className="px-6 py-3 bg-midnight-950 border-t border-slate-800 text-center text-[10px] text-slate-500">
          Immutable audit log timestamp will be generated upon entry.
        </div>
      </div>
    </div>
  );
};

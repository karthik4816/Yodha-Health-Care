import React from 'react';
import { useApp } from '../../context/AppContext';
import { AlertCircle, ArrowLeft, Calendar, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  const { setActiveView, startBooking } = useApp();

  return (
    <div className="py-24 bg-midnight-950 text-center min-h-[70vh] flex items-center justify-center">
      <div className="max-w-md mx-auto px-4 space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-royal-600/20 border border-cyan-glow/40 flex items-center justify-center text-cyan-glow mx-auto">
          <AlertCircle className="w-10 h-10 text-cyan-glow animate-pulse" />
        </div>

        <div>
          <span className="text-4xl font-black text-white block font-mono">404</span>
          <h2 className="text-2xl font-bold text-white mt-1">Medical Page Not Found</h2>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            The requested clinical portal or document link may have been relocated or updated under hospital protocols.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => setActiveView('home')}
            className="px-5 py-2.5 rounded-xl bg-royal-600 hover:bg-royal-500 text-white text-xs font-bold flex items-center gap-2 shadow-md transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </button>

          <button
            onClick={() => startBooking()}
            className="px-5 py-2.5 rounded-xl bg-navy-surface hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center gap-2 transition-all"
          >
            <Calendar className="w-4 h-4 text-cyan-glow" />
            <span>Book Appointment</span>
          </button>
        </div>
      </div>
    </div>
  );
};

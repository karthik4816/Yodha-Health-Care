import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MapPin, PhoneCall, Mail, Clock, Send, ShieldCheck, Ambulance } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { addToast, setEmergencyModalOpen } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Appointment Enquiry');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      addToast('Input Required', 'Please fill all required fields.', 'warning');
      return;
    }
    addToast('Message Dispatched', 'Our clinical concierge desk will contact you within 2 hours.', 'success');
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="py-12 bg-midnight-950 text-left min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-glow px-3 py-1 rounded-full bg-cyan-glow/10 border border-cyan-glow/20">
            24/7 Connectivity
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Connect With Yodha Health Care
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Our medical concierges, international coordinators, and trauma teams are available 24 hours a day, 365 days a year.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Information & Department Directory (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4">
              <h3 className="text-base font-bold text-white">Central Medical Campus</h3>

              <div className="space-y-4 text-xs text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-cyan-glow shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Main Campus & Trauma Tower</span>
                    <p className="text-slate-400 mt-0.5">
                      Plot 12-B, Tech Health Valley, Financial District, Hyderabad, Telangana 500032.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <PhoneCall className="w-4 h-4 text-cyan-glow shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Central Switchboard</span>
                    <p className="text-slate-400 mt-0.5">+91 40 4455 6677 / +91 40 4455 6688</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-cyan-glow shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Official Email</span>
                    <p className="text-slate-400 mt-0.5">concierge@yodhahealthcare.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-cyan-glow shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Operating Hours</span>
                    <p className="text-slate-400 mt-0.5">
                      Outpatient Clinics: Mon – Sat 08:00 AM – 08:00 PM<br />
                      Emergency & Trauma Center: 24 Hours / 7 Days a Week
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Emergency Hotline Box */}
            <div className="p-6 rounded-3xl bg-rose-950/40 border border-rose-500/40 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-600/30 flex items-center justify-center text-rose-400 animate-pulse">
                  <Ambulance className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Emergency Trauma Resuscitation</h4>
                  <p className="text-xs text-rose-300">Direct ER Hotline</p>
                </div>
              </div>

              <p className="text-xl font-black text-white tracking-tight">+91 99000 88000</p>

              <button
                onClick={() => setEmergencyModalOpen(true)}
                className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs tracking-wide transition-colors"
              >
                Launch Emergency SOS Panel
              </button>
            </div>
          </div>

          {/* Interactive Contact Form (7 cols) */}
          <div className="lg:col-span-7 p-8 rounded-3xl glass-card border border-slate-800 space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white">Send Us a Direct Message</h3>
              <p className="text-xs text-slate-400 mt-1">
                Whether you have an inquiry about a super-specialist, cashless insurance, or second medical opinions, our team is at your disposal.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="e.g. Vikramaditya"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-navy-surface border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-glow"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="vikram@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-navy-surface border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-glow"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+91 98765 00000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-navy-surface border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-glow"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Subject of Inquiry</label>
                  <select
                    value={subject}
                    onChange={e => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-navy-surface border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-glow"
                  >
                    <option value="Appointment Enquiry">Appointment Enquiry</option>
                    <option value="Second Opinion Request">Second Opinion Request</option>
                    <option value="Cashless Insurance / TPA">Cashless Insurance / TPA</option>
                    <option value="International Patient Support">International Patient Support</option>
                    <option value="Feedback / Executive Office">Feedback / Executive Office</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Message Details *</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Please describe your clinical question or assistance needed..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-navy-surface border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-glow resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-royal-600 to-cyan-glow text-white text-xs font-bold shadow-glow-blue hover:brightness-110 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Medical Inquiry</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

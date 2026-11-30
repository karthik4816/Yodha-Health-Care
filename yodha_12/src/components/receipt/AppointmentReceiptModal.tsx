import React from 'react';
import { useApp } from '../../context/AppContext';
import { QRCodeSVG } from 'qrcode.react';
import { Printer, Download, X, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Logo } from '../common/Logo';

export const AppointmentReceiptModal: React.FC = () => {
  const { selectedAppointmentForReceipt, setSelectedAppointmentForReceipt, addToast } = useApp();

  if (!selectedAppointmentForReceipt) return null;

  const appt = selectedAppointmentForReceipt;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    addToast('Receipt Prepared', 'Your digital appointment slip is ready to print or save as PDF.', 'info');
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white text-slate-900 rounded-3xl shadow-2xl overflow-hidden my-8 print-receipt">
        {/* Top Control Bar (Hidden on print) */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between no-print">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Official Medical Token Pass
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-lg bg-royal-600 hover:bg-royal-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print Slip</span>
            </button>
            <button
              onClick={handleDownloadPDF}
              className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Save PDF</span>
            </button>
            <button
              onClick={() => setSelectedAppointmentForReceipt(null)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* The Printable Medical Slip Paper */}
        <div className="p-8 sm:p-10 space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-2 border-slate-200">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold tracking-tight text-slate-950 font-heading">
                  YODHA HEALTH CARE
                </span>
                <span className="text-xs font-bold text-royal-600 uppercase tracking-widest px-2 py-0.5 rounded bg-blue-50 border border-blue-200">
                  TOKEN PASS
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                JCI & NABH Accredited Multi-Speciality Medical Research Institute
              </p>
              <p className="text-[11px] text-slate-400">
                Plot 12-B, Tech Health Valley, Financial District, Hyderabad • +91 40 4455 6677
              </p>
            </div>

            {/* QR Code */}
            <div className="flex flex-col items-center p-2 rounded-xl border border-slate-200 bg-slate-50 shrink-0">
              <QRCodeSVG
                value={`https://yodhahealthcare.com/checkin/${appt.id}`}
                size={80}
                level="M"
              />
              <span className="text-[9px] font-mono text-slate-500 mt-1">SCAN AT KIOSK</span>
            </div>
          </div>

          {/* Token Banner */}
          <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
                Appointment Reference ID
              </span>
              <p className="text-2xl font-black text-slate-900 tracking-tight font-mono">
                {appt.id}
              </p>
            </div>
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
                Status
              </span>
              <p className="text-sm font-bold text-emerald-700 flex items-center justify-end gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                {appt.status}
              </p>
            </div>
          </div>

          {/* Key Appointment Details Grid */}
          <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-xs text-slate-700">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">
                Patient Name
              </span>
              <p className="text-sm font-bold text-slate-950 mt-0.5">{appt.patientName}</p>
              <p className="text-[11px] text-slate-500">{appt.patientEmail} • {appt.patientPhone}</p>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">
                Consulting Specialist
              </span>
              <p className="text-sm font-bold text-slate-950 mt-0.5">{appt.doctorName}</p>
              <p className="text-[11px] text-royal-700 font-semibold">{appt.doctorSpeciality}</p>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">
                Consultation Schedule
              </span>
              <p className="text-sm font-bold text-slate-950 mt-0.5">{appt.date}</p>
              <p className="text-xs font-semibold text-slate-700">{appt.timeSlot}</p>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">
                Consultation Mode / Venue
              </span>
              <p className="text-sm font-bold text-slate-950 mt-0.5">{appt.consultationType}</p>
              <p className="text-xs text-slate-600">
                {appt.roomNumber || 'Encrypted Video Telehealth Portal'}
              </p>
            </div>
          </div>

          {/* Symptoms note */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
            <span className="font-bold text-slate-900 block mb-1">Reported Symptoms & Notes:</span>
            <p className="text-slate-600">{appt.symptoms}</p>
          </div>

          {/* Payment & Billing Summary */}
          <div className="p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Consultation Charge</span>
              <span>₹{appt.consultationFee.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Electronic Medical Record & Booking Fee</span>
              <span className="text-emerald-700 font-semibold">₹0.00 (Complimentary)</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Payment Mode & Transaction ID</span>
              <span className="font-mono text-slate-800">{appt.paymentTransactionId || 'TXN-YHC-PAID'}</span>
            </div>
            <div className="flex justify-between text-sm font-bold text-slate-950 pt-2 border-t border-slate-200">
              <span>Amount Paid</span>
              <span className="text-royal-600 font-black">₹{appt.consultationFee.toLocaleString()} (PAID)</span>
            </div>
          </div>

          {/* Hospital Instructions */}
          <div className="space-y-1.5 text-[11px] text-slate-500 pt-2 border-t border-slate-200">
            <p className="font-bold text-slate-800">Hospital Check-in Guidelines:</p>
            <ul className="list-disc pl-4 space-y-0.5">
              <li>Please arrive 15 minutes prior to your slot time for vital telemetry check at the nursing station.</li>
              <li>Display this digital or printed slip with the QR code at the Fast-Track reception kiosk for instant check-in.</li>
              <li>Carry previous investigations, CT/MRI films, or prescriptions if applicable.</li>
            </ul>
          </div>

          {/* Footer Signature line */}
          <div className="pt-6 flex items-center justify-between text-[10px] text-slate-400">
            <span>Electronically verified by YODHA CENTRAL HOSPITAL CORE</span>
            <span>Ref: {appt.id}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

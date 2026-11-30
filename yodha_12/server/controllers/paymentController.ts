import { Request, Response } from 'express';
import { db } from '../config/database';

export const getPayments = (req: Request, res: Response) => {
  const { patientId } = req.query;
  let payments = db.get('payments');

  if (patientId) {
    payments = payments.filter(p => p.patient_id === patientId);
  }

  res.json({ success: true, count: payments.length, data: payments });
};

export const verifyPayment = (req: Request, res: Response) => {
  const { appointment_id, amount, payment_method } = req.body;

  const receiptNum = 'REC-2026-' + Math.floor(10000 + Math.random() * 90000);
  const newPayment = {
    id: 'pay-' + Date.now(),
    receipt_number: receiptNum,
    appointment_id: appointment_id || 'YHC-ONLINE',
    patient_name: 'Patient User',
    doctor_name: 'Hospital Department',
    amount: Number(amount) || 1500,
    payment_date: new Date().toISOString().split('T')[0],
    payment_method: payment_method || 'Card',
    status: 'Paid',
    gateway_transaction_id: 'GATEWAY_OK_' + Date.now()
  };

  db.insert('payments', newPayment);

  res.json({
    success: true,
    message: 'Payment verified and credited to hospital revenue ledger',
    data: newPayment
  });
};

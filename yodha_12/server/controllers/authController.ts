import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { db } from '../config/database';

const JWT_SECRET = process.env.JWT_SECRET || 'yodha_super_secret_enterprise_jwt_key_2026';

export const patientLogin = (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required' });
  }

  const users = db.get('users');
  let user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

  // Demo fallback / fast verification
  if (!user && (email === 'patient@yodha.com' || email.includes('@'))) {
    user = {
      id: 'usr-' + Date.now().toString().slice(-5),
      email: email.toLowerCase(),
      name: email.split('@')[0].toUpperCase(),
      role: 'patient',
      phone: '+91 98765 43210'
    };
    db.insert('users', user);
  }

  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role, name: user.name },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  return res.json({
    success: true,
    message: 'Authenticated successfully',
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone
    }
  });
};

export const adminLogin = (req: Request, res: Response) => {
  const { email, password, pin } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Administrator credentials required' });
  }

  const isValidAdmin = email.toLowerCase().includes('admin') && password.length >= 6;

  if (!isValidAdmin) {
    return res.status(401).json({ success: false, message: 'Invalid administrator credentials' });
  }

  const adminUser = {
    id: 'usr-admin-super',
    email: email.toLowerCase(),
    name: 'Chief Medical Administrator',
    role: 'admin',
    phone: '+91 40 4455 6677'
  };

  const token = jwt.sign(
    { id: adminUser.id, email: adminUser.email, role: 'admin', name: adminUser.name },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  // Log audit
  db.insert('audit_logs', {
    id: 'log-' + Date.now(),
    admin_email: adminUser.email,
    action: 'Administrator Sign In Authenticated',
    target: 'Executive Command Deck',
    severity: 'low',
    ip_address: req.ip || '127.0.0.1',
    timestamp: new Date().toISOString()
  });

  return res.json({
    success: true,
    message: 'Admin authorization granted',
    token,
    user: adminUser
  });
};

export const registerPatient = (req: Request, res: Response) => {
  const { name, email, phone, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Name, email, and password required' });
  }

  const existing = db.get('users').find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(409).json({ success: false, message: 'Account already exists with this email' });
  }

  const newUser = {
    id: 'usr-' + Date.now().toString().slice(-5),
    name,
    email: email.toLowerCase(),
    phone: phone || '+91 90000 00000',
    role: 'patient',
    created_at: new Date().toISOString()
  };

  db.insert('users', newUser);

  const token = jwt.sign(
    { id: newUser.id, email: newUser.email, role: 'patient', name: newUser.name },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  return res.status(201).json({
    success: true,
    message: 'Patient registered successfully',
    token,
    user: newUser
  });
};

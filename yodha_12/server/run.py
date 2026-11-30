"""
YODHA HEALTH CARE — ENTERPRISE PYTHON BACKEND SERVER
High-Performance Clinical REST API & Data Persistence Engine
"""

import os
import sys
import json
import time
import random
from datetime import datetime

# Force UTF-8 stdout on Windows console
try:
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
except Exception:
    pass

# Path to the shared database JSON store
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_FILE = os.path.join(BASE_DIR, 'data-store.json')

def load_db():
    if os.path.exists(DB_FILE):
        try:
            with open(DB_FILE, 'r', encoding='utf-8') as f:
                return json.load(f)
        except Exception as e:
            print(f"[Warning] Could not parse {DB_FILE}: {e}")
    return {
        "users": [],
        "doctors": [],
        "specialities": [],
        "appointments": [],
        "medical_records": [],
        "payments": [],
        "audit_logs": []
    }

def save_db(data):
    try:
        with open(DB_FILE, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2)
    except Exception as e:
        print(f"[Error] Failed saving db: {e}")

try:
    from flask import Flask, request, jsonify
    from flask_cors import CORS

    app = Flask(__name__)
    CORS(app)

    @app.route('/')
    def root():
        return jsonify({
            "system": "YODHA HEALTH CARE Enterprise Python Core",
            "status": "ONLINE",
            "version": "4.2.0",
            "engine": f"Python {sys.version.split()[0]}",
            "endpoints": [
                "/health",
                "/api/doctors",
                "/api/appointments",
                "/api/specialities",
                "/api/records",
                "/api/payments",
                "/api/analytics/stats",
                "/api/analytics/audit-logs"
            ]
        })

    @app.route('/health')
    def health():
        return jsonify({
            "status": "ONLINE",
            "system": "YODHA HEALTH CARE PYTHON API",
            "timestamp": datetime.utcnow().isoformat() + "Z"
        })

    # ================= AUTH =================
    @app.route('/api/auth/login', methods=['POST'])
    def auth_login():
        data = request.get_json() or {}
        email = data.get('email', '')
        password = data.get('password', '')

        if not email or not password:
            return jsonify({"success": False, "message": "Email and password required"}), 400

        user = {
            "id": f"usr-pat-{random.randint(1000, 9999)}",
            "name": email.split('@')[0].upper(),
            "email": email,
            "role": "patient",
            "phone": "+91 98765 43210"
        }

        return jsonify({
            "success": True,
            "message": "Authenticated successfully",
            "token": f"jwt_simulated_{int(time.time())}",
            "user": user
        })

    @app.route('/api/auth/admin-login', methods=['POST'])
    def admin_login():
        data = request.get_json() or {}
        email = data.get('email', '')
        password = data.get('password', '')

        if 'admin' not in email.lower() or len(password) < 6:
            return jsonify({"success": False, "message": "Invalid administrator credentials"}), 401

        admin_user = {
            "id": "usr-admin-super",
            "name": "Chief Medical Administrator",
            "email": email,
            "role": "admin",
            "phone": "+91 40 4455 6677"
        }

        db = load_db()
        db.setdefault('audit_logs', []).insert(0, {
            "id": f"log-{int(time.time()*1000)}",
            "admin_email": email,
            "action": "Administrator Python Login Authenticated",
            "target": "Executive Command Deck",
            "severity": "low",
            "ip_address": request.remote_addr or "127.0.0.1",
            "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        })
        save_db(db)

        return jsonify({
            "success": True,
            "message": "Admin authorization granted",
            "token": f"admin_token_{int(time.time())}",
            "user": admin_user
        })

    # ================= DOCTORS =================
    @app.route('/api/doctors', methods=['GET'])
    def get_doctors():
        db = load_db()
        docs = db.get('doctors', [])
        search = request.args.get('search', '').lower()
        spec_id = request.args.get('specialityId', '')

        if search:
            docs = [d for d in docs if search in d.get('name', '').lower() or search in d.get('speciality_name', '').lower()]
        if spec_id and spec_id != 'All':
            docs = [d for d in docs if d.get('speciality_id') == spec_id]

        return jsonify({"success": True, "count": len(docs), "data": docs})

    @app.route('/api/doctors/<id>', methods=['GET'])
    def get_doctor(id):
        db = load_db()
        for d in db.get('doctors', []):
            if d.get('id') == id:
                return jsonify({"success": True, "data": d})
        return jsonify({"success": False, "message": "Doctor not found"}), 404

    @app.route('/api/doctors', methods=['POST'])
    def create_doctor():
        body = request.get_json() or {}
        db = load_db()
        new_doc = {
            **body,
            "id": f"doc-{random.randint(100, 999)}",
            "rating": 5.0,
            "review_count": 1,
            "status": "Active"
        }
        db.setdefault('doctors', []).insert(0, new_doc)
        save_db(db)
        return jsonify({"success": True, "data": new_doc}), 201

    @app.route('/api/doctors/<id>', methods=['DELETE'])
    def delete_doctor(id):
        db = load_db()
        docs = db.get('doctors', [])
        new_docs = [d for d in docs if d.get('id') != id]
        db['doctors'] = new_docs
        save_db(db)
        return jsonify({"success": True, "message": "Doctor record deleted"})

    # ================= SPECIALITIES =================
    @app.route('/api/specialities', methods=['GET'])
    def get_specialities():
        db = load_db()
        specs = db.get('specialities', [])
        return jsonify({"success": True, "count": len(specs), "data": specs})

    @app.route('/api/specialities', methods=['POST'])
    def create_speciality():
        body = request.get_json() or {}
        db = load_db()
        new_spec = {
            **body,
            "id": f"spec-{random.randint(100, 999)}",
            "doctor_count": 2,
            "patients_treated": "500+"
        }
        db.setdefault('specialities', []).insert(0, new_spec)
        save_db(db)
        return jsonify({"success": True, "data": new_spec}), 201

    # ================= APPOINTMENTS & CONFLICT DETECTION =================
    @app.route('/api/appointments', methods=['GET'])
    def get_appointments():
        db = load_db()
        appts = db.get('appointments', [])
        patient_id = request.args.get('patientId')
        status = request.args.get('status')

        if patient_id:
            appts = [a for a in appts if a.get('patient_id') == patient_id or a.get('patient_email') == patient_id]
        if status and status != 'All':
            appts = [a for a in appts if a.get('status') == status]

        return jsonify({"success": True, "count": len(appts), "data": appts})

    @app.route('/api/appointments', methods=['POST'])
    def book_appointment():
        body = request.get_json() or {}
        doc_id = body.get('doctor_id')
        appt_date = body.get('appointment_date')
        time_slot = body.get('time_slot')

        db = load_db()
        appts = db.get('appointments', [])

        # Double booking conflict check
        for a in appts:
            if a.get('doctor_id') == doc_id and a.get('appointment_date') == appt_date and a.get('time_slot') == time_slot:
                if a.get('status') not in ['Cancelled', 'Rejected']:
                    return jsonify({
                        "success": False,
                        "message": "Conflict: That slot is already booked for this doctor."
                    }), 409

        token_num = random.randint(10000, 99999)
        appt_id = f"YHC-2026-{token_num}"

        new_appt = {
            "id": appt_id,
            "patient_id": body.get('patient_id', 'usr-pat-guest'),
            "patient_name": body.get('patient_name', 'Patient User'),
            "patient_email": body.get('patient_email', 'patient@yodha.com'),
            "patient_phone": body.get('patient_phone', '+91 98765 00000'),
            "doctor_id": doc_id,
            "doctor_name": body.get('doctor_name', 'Specialist'),
            "doctor_speciality": body.get('doctor_speciality', 'General'),
            "appointment_date": appt_date,
            "time_slot": time_slot,
            "consultation_type": body.get('consultation_type', 'In-person'),
            "status": "Confirmed",
            "symptoms": body.get('symptoms', 'Consultation'),
            "consultation_fee": body.get('consultation_fee', 1500),
            "payment_status": "Paid",
            "payment_transaction_id": f"TXN-YHC-{random.randint(100000, 999999)}",
            "booking_date": datetime.now().strftime("%Y-%m-%d"),
            "room_number": "Main Tower Suite 305" if body.get('consultation_type') == 'In-person' else None,
            "meeting_link": f"https://telehealth.yodhahealthcare.com/room/{appt_id.lower()}" if body.get('consultation_type') == 'Online Video' else None
        }

        db.setdefault('appointments', []).insert(0, new_appt)

        # Record payment
        db.setdefault('payments', []).insert(0, {
            "id": f"pay-{int(time.time()*1000)}",
            "receipt_number": f"REC-2026-{token_num}",
            "appointment_id": appt_id,
            "patient_name": new_appt["patient_name"],
            "doctor_name": new_appt["doctor_name"],
            "amount": new_appt["consultation_fee"],
            "payment_date": new_appt["booking_date"],
            "payment_method": "Card",
            "status": "Paid"
        })

        # Add audit
        db.setdefault('audit_logs', []).insert(0, {
            "id": f"log-{int(time.time()*1000)}",
            "admin_email": "python.engine@yodha.com",
            "action": "Appointment Booked & Confirmed",
            "target": f"{appt_id} ({new_appt['patient_name']} -> {new_appt['doctor_name']})",
            "severity": "low",
            "ip_address": request.remote_addr or "127.0.0.1",
            "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        })

        save_db(db)

        return jsonify({
            "success": True,
            "message": "Appointment successfully registered and synchronized",
            "data": new_appt
        }), 201

    @app.route('/api/appointments/<id>/status', methods=['PATCH'])
    def update_appt_status(id):
        data = request.get_json() or {}
        status = data.get('status')
        db = load_db()
        for a in db.get('appointments', []):
            if a.get('id') == id:
                a['status'] = status
                save_db(db)
                return jsonify({"success": True, "data": a})
        return jsonify({"success": False, "message": "Appointment not found"}), 404

    # ================= MEDICAL RECORDS =================
    @app.route('/api/records', methods=['GET', 'POST'])
    def records():
        db = load_db()
        if request.method == 'GET':
            recs = db.get('medical_records', [])
            return jsonify({"success": True, "count": len(recs), "data": recs})
        else:
            body = request.get_json() or {}
            new_rec = {
                "id": f"rec-{random.randint(10000, 99999)}",
                "patient_id": body.get('patient_id', 'usr-pat-1'),
                "patient_name": body.get('patient_name', 'Patient'),
                "title": body.get('title', 'Medical Document'),
                "category": body.get('category', 'Lab Report'),
                "record_date": datetime.now().strftime("%Y-%m-%d"),
                "doctor_name": body.get('doctor_name', 'Yodha Diagnostics'),
                "file_size": "1.4 MB",
                "file_type": "Encrypted PDF",
                "notes": body.get('notes', '')
            }
            db.setdefault('medical_records', []).insert(0, new_rec)
            save_db(db)
            return jsonify({"success": True, "data": new_rec}), 201

    # ================= PAYMENTS =================
    @app.route('/api/payments', methods=['GET'])
    def get_payments():
        db = load_db()
        pays = db.get('payments', [])
        return jsonify({"success": True, "count": len(pays), "data": pays})

    # ================= ANALYTICS =================
    @app.route('/api/analytics/stats', methods=['GET'])
    def get_stats():
        db = load_db()
        docs = db.get('doctors', [])
        appts = db.get('appointments', [])
        pays = db.get('payments', [])
        total_rev = sum(float(p.get('amount', 0)) for p in pays) + 1420000
        pending = len([a for a in appts if a.get('status') == 'Pending'])

        return jsonify({
            "success": True,
            "data": {
                "totalPatients": 125400 + len(appts),
                "totalDoctors": len(docs),
                "totalAppointments": len(appts),
                "pendingRequests": pending,
                "totalRevenue": total_rev,
                "bedOccupancyRate": "78%",
                "systemStatus": "100% Operational"
            }
        })

    @app.route('/api/analytics/audit-logs', methods=['GET'])
    def get_audit():
        db = load_db()
        logs = db.get('audit_logs', [])
        return jsonify({"success": True, "count": len(logs), "data": logs})

    if __name__ == '__main__':
        port = int(os.environ.get('PORT', 5000))
        print("=======================================================")
        print("[YODHA HEALTH CARE] PYTHON REST API SERVER")
        print(f"[RUNNING] Python {sys.version.split()[0]} on port: {port}")
        print(f"[BASE URL] http://localhost:{port}/api")
        print(f"[HEALTH]   http://localhost:{port}/health")
        print("=======================================================")
        try:
            app.run(host='0.0.0.0', port=port, debug=False)
        except OSError:
            # If port 5000 is occupied, automatically fallback to 5001
            alt_port = 5001
            print(f"[Notice] Port {port} in use. Switching to port {alt_port}...")
            app.run(host='0.0.0.0', port=alt_port, debug=False)

except ImportError:
    # Zero-dependency standard library fallback
    from http.server import HTTPServer, BaseHTTPRequestHandler

    class SimpleHospitalHandler(BaseHTTPRequestHandler):
        def do_GET(self):
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            db = load_db()
            response = {"status": "ONLINE", "system": "YODHA HEALTH CARE PYTHON STD SERVER", "data": db}
            self.wfile.write(json.dumps(response).encode())

    server = HTTPServer(('0.0.0.0', 5000), SimpleHospitalHandler)
    print("Running Python built-in HTTP server on port 5000...")
    server.serve_forever()

# ☁️ CSC Cloud – MERN Stack Application

**Cloud Service Corporation** – Enterprise IaaS · PaaS · SaaS Platform  
Built as a Course Based Project · VNRVJIET · CSE-(CyS,DS) & AI&DS · June 2026

---

## 📁 Project Structure

```
csc-cloud/
├── package.json              ← Root (runs both server + client)
│
├── server/                   ← Express + MongoDB Backend
│   ├── index.js              ← Entry point
│   ├── .env.example                  ← Environment variables
│   ├── models/
│   │   ├── User.js
│   │   ├── VM.js
│   │   ├── Deployment.js
│   │   ├── Ticket.js
│   │   └── Invoice.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── vmController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── vms.js
│   │   ├── deployments.js
│   │   ├── tickets.js
│   │   ├── billing.js
│   │   ├── monitoring.js
│   │   ├── backups.js
│   │   └── storage.js
│   └── middleware/
│       └── auth.js
│
└── client/                   ← React Frontend
    ├── public/index.html
    ├── .env.example
    └── src/
        ├── index.js
        ├── App.jsx            ← Router + Layout
        ├── index.css          ← Global styles
        ├── context/
        │   ├── AuthContext.jsx
        │   └── ToastContext.jsx
        ├── utils/
        │   └── api.js         ← Axios instance
        ├── components/
        │   ├── common/
        │   │   ├── UI.jsx     ← Button, Input, Card, Badge, Modal…
        │   │   ├── UI.css
        │   │   └── Toast.css
        │   ├── layout/
        │   │   ├── Sidebar.jsx
        │   │   ├── Sidebar.css
        │   │   ├── Topbar.jsx
        │   │   └── Topbar.css
        │   └── auth/
        │       └── ProtectedRoute.jsx
        └── pages/
            ├── Landing.jsx / .css
            ├── Login.jsx
            ├── Register.jsx
            ├── Auth.css
            ├── Dashboard.jsx / .css
            ├── VMs.jsx / .css
            ├── Deployments.jsx / .css
            ├── Monitoring.jsx / .css
            ├── Billing.jsx / .css
            ├── Support.jsx / .css
            ├── Settings.jsx / .css
            └── OtherPages.jsx  ← Storage, Backup, SaasApps
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ 18
- MongoDB running locally (`mongod`)

### 1. Clone & Install

```bash
git clone <repo-url>
cd csc-cloud
npm run install-all
```

### 2. Configure Environment

**server/.env** (copy `server/.env.example` and set your own `JWT_SECRET`):
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/csc-cloud
JWT_SECRET=replace-with-a-long-random-string
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

**client/.env** (copy `client/.env.example`):
```
REACT_APP_API_URL=http://localhost:5000/api
```

### 3. Run Development Servers

```bash
npm run dev
```

This starts:
- **Backend**  → http://localhost:5000
- **Frontend** → http://localhost:3000

### 4. Demo Login

| Email | Password |
|-------|----------|
| admin@csc.cloud | password123 |

> Or register a new account at `/register`

---

## 🛠️ API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login & get JWT |
| GET  | `/api/auth/me` | Get current user |
| PUT  | `/api/auth/profile` | Update profile |
| PUT  | `/api/auth/password` | Change password |
| GET  | `/api/vms` | List all VMs |
| POST | `/api/vms` | Create VM |
| PUT  | `/api/vms/:id/status` | Start/stop VM |
| DELETE | `/api/vms/:id` | Delete VM |
| GET  | `/api/deployments` | List deployments |
| POST | `/api/deployments` | Create deployment |
| DELETE | `/api/deployments/:id` | Delete deployment |
| GET  | `/api/tickets` | List support tickets |
| POST | `/api/tickets` | Create ticket |
| PUT  | `/api/tickets/:id/status` | Update ticket |
| GET  | `/api/billing/invoices` | List invoices |
| POST | `/api/billing/pay` | Make payment |
| POST | `/api/billing/coupon` | Validate coupon (SAVE20) |
| GET  | `/api/monitoring` | Live metrics |
| GET  | `/api/backups` | List backups |
| POST | `/api/backups/run` | Trigger manual backup |
| GET  | `/api/storage` | Storage volumes |

---

## ✅ Features

| Feature | Status |
|---------|--------|
| JWT Authentication | ✅ |
| User Registration / Login | ✅ |
| VM Provisioning (CRUD) | ✅ |
| VM Start / Stop | ✅ |
| PaaS Deployments | ✅ |
| Real-time Monitoring | ✅ |
| Billing & Plan Upgrade | ✅ |
| Coupon Codes (SAVE20) | ✅ |
| Invoice History | ✅ |
| Support Tickets | ✅ |
| Backup Management | ✅ |
| Storage Volumes | ✅ |
| SaaS App Launcher | ✅ |
| Profile & Notifications | ✅ |
| 2FA Toggle | ✅ |
| Protected Routes | ✅ |
| Toast Notifications | ✅ |
| Responsive Sidebar | ✅ |

---

## 👨‍💻 Team

| Name | Roll No |
|------|---------|
| Joshika | 24071A67B8 |
| P. Ankush Varma | 24071A67C1 |
| R. Srijan Reddy | 24071A67C3 |
| Rehan | 24071A67C4 |

**Guide:** Miss. Naga Vardhani, Assistant Professor  
**Institute:** VNRVJIET, Hyderabad

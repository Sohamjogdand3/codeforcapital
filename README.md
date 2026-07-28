# 🛡️ CapitalShield — AI-Powered Personal Finance & Real-Time Fraud Detection Platform

[![Python](https://img.shields.io/badge/Python-3.10%2B-blue.svg)](https://www.python.org/)
[![Django](https://img.shields.io/badge/Django-5.0%2B-092E20.svg)](https://www.djangoproject.com/)
[![React](https://img.shields.io/badge/React-19.0-61DAFB.svg)](https://react.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**CapitalShield** is an enterprise-grade financial management platform designed to deliver unified expense tracking, intelligent budget forecasting, and real-time machine-learning-driven fraud detection across web and mobile clients.

---

## 📌 Executive Summary

* **Challenge:** Modern financial applications struggle to detect fraud in real time while offering seamless, multi-client unified financial tracking. Standard polling mechanisms cause high latency, and traditional rule-based filters fail to catch sophisticated transaction anomalies.
* **Action:** Developed a high-throughput Django REST Framework backend coupled with Machine Learning anomaly-detection models and WebSockets via Django Channels for sub-second fraud alert dispatching to clients.

---

## ✨ Key Features

* 🧠 **AI-Powered Fraud Detection Engine:** Machine Learning models continuously evaluate transaction patterns (velocity, geographical anomalies, spending spikes) to flag fraudulent activities instantly.
* ⚡ **Real-Time WebSocket Alerts:** Powered by **Django Channels** and **Redis** pub/sub, pushing instant push notifications and security alerts to connected web and mobile clients.
* 📊 **Unified Financial Dashboard:** Interactive financial analytics, income vs. expense breakdowns, and visual reporting built with **Recharts**.
* 💡 **Intelligent Budget Planner:** Dynamic budget calculators providing personalized savings targets and actionable financial guidance.
* 🔐 **Robust Authentication & Security:** Session and token-based authentication protocols protecting sensitive financial telemetry.
* 📱 **Cross-Platform Client Ready:** Modular API design seamlessly serving web (React) and mobile (iOS/Android/React Native) clients.

---

## 🏗️ Architecture & System Design

```mermaid
graph TD
    Client[Web & Mobile Clients] -->|HTTPS REST APIs| DRF[Django REST Framework]
    Client -->|WebSocket WSS| Channels[Django Channels / ASGI]
    
    subgraph Backend Core
        DRF --> Auth[Auth & Profile Module]
        DRF --> Fin[Financial Tracker & Budget Engine]
        DRF --> MLService[ML Fraud Detection Engine]
    end

    subgraph Real-Time Event Bus
        Channels --> Redis[(Redis Channel Layer)]
        MLService -->|Anomaly Detected| Redis
        Redis -->|Push Alert| Channels
    end

    subgraph Data Store
        Auth --> DB[(PostgreSQL / SQLite Database)]
        Fin --> DB
        MLService --> DB
    end
```

---

## 🛠️ Tech Stack

| Domain | Technologies Used |
| :--- | :--- |
| **Frontend** | React 19, Vite, React Router DOM v7, Recharts, Lucide Icons, Vanilla CSS |
| **Backend API** | Python, Django 5+, Django REST Framework (DRF) |
| **Real-Time Protocol** | Django Channels, WebSockets, ASGI, Redis |
| **Machine Learning** | Python (Scikit-Learn / PyTorch / Pandas / NumPy) |
| **Database** | PostgreSQL (Production) / SQLite3 (Development) |
| **Deployment & Ops** | Docker, Gunicorn, Uvicorn |

---

## 📂 Repository Structure

```
Code-for-capital/
├── Frontend/                           # React + Vite Client Application
│   ├── src/
│   │   ├── api/                        # API client services & interceptors
│   │   ├── screens/                    # View components
│   │   │   ├── LandingPage.jsx         # Product landing page
│   │   │   ├── LoginPage.jsx           # User authentication login
│   │   │   ├── SignupPage.jsx          # Registration view
│   │   │   ├── BudgetCalculator.jsx    # Savings planner & budget calculator
│   │   │   ├── FraudAlerts.jsx         # Real-time fraud notification hub
│   │   │   ├── InsightsScreen.jsx      # Recharts financial analytics
│   │   │   ├── GuidancePage.jsx        # Interactive financial literacy guide
│   │   │   └── TransactionScreen.jsx   # Expense tracking & history
│   │   ├── App.jsx                     # Top-level application router
│   │   └── MainApp.jsx                 # Dashboard shell & tab controller
│   └── package.json
└── backend/
    └── core/                           # Django Backend Application
        ├── manage.py                   # Django management script
        ├── core/                       # Core ASGI/WSGI settings & root router
        └── authapp/                    # Authentication & profile endpoints
```

---

## 🚀 Getting Started

### Prerequisites

* **Python** >= 3.10
* **Node.js** >= 18.0
* **Redis** (for real-time Django Channels layer)

---

### 1. Backend Setup

```bash
# Navigate to the backend directory
cd backend/core

# Create and activate a virtual environment
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install Python dependencies
pip install django djangorestframework channels channels-redis scikit-learn pandas

# Run database migrations
python manage.py migrate

# Start the Django development server
python manage.py runserver
```

---

### 2. Frontend Setup

```bash
# Navigate to the frontend directory
cd Frontend

# Install node dependencies
npm install

# Start the Vite development server
npm run dev
```

The application will be running at `http://localhost:5173/`.

---

## 📡 API Overview

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/auth/signup/` | Register a new user profile | ❌ |
| `POST` | `/api/auth/login/` | Authenticate user & start session | ❌ |
| `GET` | `/api/auth/profile/` | Fetch authenticated user details | ✅ |
| `POST` | `/api/transactions/` | Record new transaction for ML inspection | ✅ |
| `WS` | `/ws/fraud-alerts/` | Real-time WebSocket connection for fraud alerts | ✅ |

---

## 🛡️ Real-Time Fraud Detection Workflow

1. **Transaction Ingestion:** Every incoming transaction payload (amount, location, timestamp, device fingerprint) is evaluated by the backend.
2. **ML Model Inference:** The anomaly detection model computes a real-time risk score based on historical baseline behavior.
3. **Alert Dispatching:** If the risk score exceeds the alert threshold, an event is triggered over **Django Channels** and broadcast to the user's active Web & Mobile WebSocket sessions instantaneously.

---

## 🤝 Contributing

Contributions are always welcome! Please read our guidelines before submitting a pull request:

1. Fork the Project Repository.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git checkout origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📜 License

Distributed under the **MIT License**. See `LICENSE` for more details.
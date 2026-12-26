# NexTrace

A distributed API monitoring platform that tracks uptime, analyzes latency, detects failures, and delivers real-time alerts to ensure reliable API performance.

# About

The Distributed API Uptime & Latency Monitor is a full-stack web application that continuously monitors the availability, response time, and performance of APIs across multiple servers or locations. It provides developers and DevOps teams with a centralized dashboard to track uptime, identify failures, analyze latency trends, view incident history, and receive automated alerts when an API becomes unavailable or performs poorly.

## Features

### 1. Distributed API Monitoring
Continuously checks API endpoints from multiple monitoring locations to track availability.

### 2. Uptime & Latency Analytics
Measures API uptime, response time, and performance trends through interactive graphs.

### 3. Real-Time Failure Detection
Automatically identifies failed requests, slow responses, and unavailable endpoints.

### 4. Instant Alerts & Notifications
Sends alerts when APIs experience downtime or exceed configured response-time thresholds.

### 5. Incident & Status Management
Maintains incident history, tracks service recovery, and provides API health reports.

### **Tech Stack**

- **Frontend:** Next.js (React) for building a responsive and interactive monitoring dashboard.
- **Styling:** Tailwind CSS for modern, responsive UI design.
- **Data Visualization:** Chart.js / Recharts for uptime statistics and latency time-series graphs.
- **Backend:** Node.js + Express.js for REST APIs and monitoring services.
- **Background Workers:** BullMQ / Node-Cron for scheduled API health checks and background tasks.
- **Cache & Queue:** Redis for job queue management, rate limiting, and temporary status storage.
- **Database:** PostgreSQL for storing users, API endpoints, monitoring results, and incident history; TimescaleDB extension for time-series latency data.
- **Authentication:** JWT-based authentication with bcrypt password hashing.
- **Deployment:** Vercel for frontend and Render for backend, with managed PostgreSQL and Redis hosting.


## Project Structure

```
NexTrace/
├── .github/
│   └── workflows/
│       └── ci.yml
├── client/                  # Frontend
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── utils/
│   ├── .env.example
│   └── package.json
├── server/                  # Backend
│   ├── src/
│   │   ├── config/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── models/
│   │   ├── middleware/
│   │   └── utils/
│   ├── tests/
│   ├── .env.example
│   └── package.json
├── docs/
├── .gitignore
├── docker-compose.yml
├── LICENSE
└── README.md
```

# Getting Started
# Prerequisites
• Node.js (LTS)
• Git

# Installation
bash
git clone https://github.com/sampatil232/NexTrace.git
cd NexTrace
cd client
npm install
cd ../server
npm install

# Environment Variables

Copy server/.env.example to server/.env and fill in your values. Never commit .env.

# Run

Start the client and server in separate terminals, from the project root:

bash
cd client
npm run dev
bash
cd server
npm run dev


# Contributing
Fork the repository
Create a branch: git checkout -b feature/your-feature
Commit and push your changes
Open a pull request

# Author

# sampatil232

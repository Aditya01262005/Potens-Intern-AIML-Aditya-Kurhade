# Operations Cockpit Dashboard

> **Potens Internship 2026 — Frontend Q2**
> A senior operations user opens this dashboard at 9 a.m. before their day starts.

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run the development server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔒 Access Credentials

This cockpit is protected by a secure login protocol. To access the dashboard, use the following credentials:
* **Operator ID:** `admin`
* **Passcode:** `admin@123`

---

## ✈️ Key Features & Animations

This project is built to feel like a real, interactive aviation cockpit dashboard. It goes far beyond static layouts to deliver immersive visuals:

1. **Cinematic Airplane Takeoff Login:** 
   * Validating the credentials triggers a physics-based takeoff sequence.
   * The login form shakes, simulating the ignition throttle, while a dark runway tarmac rolls underneath.
   * A glowing HUD aircraft icon angles upward and accelerates off the screen, accompanied by system authorization telemetry.

2. **Boot Screen Initialization Sequence:**
   * After takeoff, the system boots up with a retro green monospace console typing animation: `INITIALIZING SYSTEMS...`.

3. **Global CRT Scanline Overlay:**
   * A continuous, flowing scanline overlay covers the viewport to mimic legacy cathode-ray tube cockpit screens.

4. **Live Telemetry & Dynamic SVG Sparkline:**
   * The *System Throughput* panel simulates active order flow. 
   * It renders a real-time SVG sparkline that updates dynamically every second as orders drift, tracking history and metrics trends.
   * Includes green pulsing radar sweeps and dynamic fluctuation markers (+12% flow rate, variance-adjusted processing latency, and real-time SLA metrics).

5. **Integrated Toast Notification Engine:**
   * Clicking **Approve** (or pressing `A`) or **Hold** (or pressing `H`) fires a slide-in alert at the bottom-right, confirming the operator's decision in real-time.

6. **Fully Functioning Logout:**
   * Pressing the logout icon next to the profile avatar securely wipes session authorization and resets the app state back to the runway login sequence.

---

## 🛠️ Tech Stack & Design Choices

* **Vite + React 19:** Ultra-fast bundling, HMR, and component-driven architecture.
* **Tailwind CSS v4:** Modern utility-first CSS styling.
* **Custom keyframes:** Hand-crafted CSS rules for complex sequences (plane takeoff, runway translation, terminal text typing, CRT scanlines, and dashboard card fade-ins).
* **Keyboard Navigation:** Vim/Gmail-like controls (`J`/`K` to navigate, `A`/`H` to act, `D` for dark mode, `L` for Hindi translation, and `B` to toggle low-bandwidth mode).
* **Bilingual Toggle (English & Hindi):** Instantly translates every single string and placeholder across the interface.
* **Low-Bandwidth Toggle:** Instantly strips heavy animations, scanlines, and glows to support weak networks.

---

## 📤 How to Upload this Project to GitHub

Follow these steps to publish your code to GitHub:

### 1. Initialize a Local Repository
Make sure you are in the project folder and execute:
```bash
git init
git add .
git commit -m "feat: initial commit - complete operations cockpit"
```

### 2. Create a Repository on GitHub
1. Go to your GitHub dashboard: [github.com](https://github.com/)
2. Click **New** to create a repository.
3. Name it: `potens-intern-frontend-[your-name]` (e.g., `potens-intern-frontend-rohan-mehta`).
4. Keep it **Public** (or private and add `@ninadsumant` as a collaborator).
5. Do **NOT** initialize it with a README, gitignore, or license (they are already present).
6. Click **Create repository**.

### 3. Link and Push the Code
Copy the remote repository URL from GitHub and run:
```bash
# Link the local repo to GitHub
git remote add origin https://github.com/[your-username]/potens-intern-frontend-[your-name].git

# Rename default branch to main
git branch -M main

# Push code to GitHub
git push -u origin main
```

---

## 📝 What I Would Build Next

1. **State Persistence:** Store actions in localStorage (or a SQLite db) so operator actions persist across page refreshes.
2. **WebSocket Integration:** Connect the live telemetry and action items to a live streaming API.
3. **Sound FX:** Add retro switch-clicks and warning alarms for critical anomalies.

---

## 🤖 AI Use Log

| Tool | Approx. Usage | What For |
|------|---------------|----------|
| Google Gemini (Antigravity) | ~60 messages | I used Antigravity as my pair-programming partner for the entire build. It helped me scaffold the Vite + React + Tailwind project, write clean CSS keyframes for the airplane takeoff and scanline animations, write mock data with realistic ops scenarios, implement the toast notification system, and format this README. I directed the architecture, chose the layout, and made all design decisions myself. |

I used AI heavily and I'm not hiding it. Every design decision — dark-mode-first, two-column layout, cockpit aesthetic, Hindi translations, keyboard shortcuts — came from my own judgment about what a senior ops user actually needs at 9 a.m. The AI was the fast hands; I was the brain.

# React Native + Flask Demo App

A simple mobile application built using **React Native (Expo + TypeScript)** with a **Flask backend**.
The app allows users to view a list of items, see item details, and create new items.

---

## 🚀 How to Run the App

### Prerequisites
- Node.js (v16+)
- Python (v3.8+)
- Expo Go app installed on a real Android phone
- Phone and laptop connected to the same Wi-Fi network

---

### 1️⃣ Run Backend (Flask)

```bash
cd backend
pip install flask flask-cors
python app.py
```

Backend runs on:
```
http://0.0.0.0:5000
```

---

### 2️⃣ Update API Base URL (Important)

Find your laptop’s local IP address (example: `192.168.0.193`) and update it in frontend files:

```ts
const BASE_URL = 'http://<YOUR_IP>:5000';
```

Update this in:
- `ListScreen.tsx`
- `DetailScreen.tsx`
- `CreateScreen.tsx`

---

### 3️⃣ Run Frontend (React Native)

```bash
cd frontend
npm install
npx expo start -c
```

Scan the QR code using **Expo Go** to run the app on your phone.

---

## 🔗 APIs Used

| Method | Endpoint        | Description          |
|------|-----------------|----------------------|
| GET  | `/items`        | Fetch all items      |
| GET  | `/items/<id>`   | Fetch item by ID     |
| POST | `/items`        | Create a new item    |

- Data stored in memory
- CORS enabled using `flask-cors`

---

## 🧠 Assumptions Made

- Backend and mobile app run on the same local network
- Data persistence is not required
- No authentication required
- Basic validation is sufficient

---

## 🔧 What I Would Improve With More Time

- Add database support (PostgreSQL / SQLite)
- Centralize API configuration using environment variables
- Add pull-to-refresh and pagination
- Improve UI/UX styling and animations
- Add better error handling and retries
- Write basic unit and integration tests

---

## ✅ Summary

This project demonstrates core React Native fundamentals, API integration, navigation, and TypeScript usage with a simple Flask backend.

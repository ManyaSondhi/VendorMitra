# 🛒 Vendor Mitra – B2B Multi-Vendor Marketplace with Real-Time Bargaining

## 🚀 Overview

Vendor Mitra is a full-stack **B2B marketplace platform** designed to connect buyers with multiple vendors on a single system. The platform enables **real-time price negotiation**, **geolocation-based discovery**, and **multi-vendor ordering**, making procurement more flexible, efficient, and intelligent.

This project focuses on solving real-world inefficiencies in traditional B2B purchasing by introducing **dynamic pricing and direct interaction between buyers and suppliers**.

---

## ✨ Key Features

### 🔹 Real-Time Bargaining System (Core USP)

* Live price negotiation between buyers and vendors
* Supports **cart-level and per-item bargaining**
* Persistent bargain tracking across sessions
* Auto-open negotiation prompts and status updates
* Final price validation before checkout

---

### 🔹 Multi-Vendor Marketplace

* Buyers can interact with **multiple vendors simultaneously**
* Add products from different vendors into a single cart
* Vendor-specific pricing and negotiation flows

---

### 🔹 Geolocation-Based Vendor Discovery

* Detects nearby suppliers
* Displays vendors based on **location proximity**
* Enables faster and more relevant sourcing

---

### 🔹 Smart Cart System

* Handles **multi-vendor carts**
* Supports bargaining within cart
* Real-time updates of negotiated prices
* Order summary with final agreed pricing

---

### 🔹 Inventory & Product Management

* Vendor-side product listings
* Stock tracking and updates
* Product reviews and ratings system

---

### 🔹 Flash Sale & Dynamic Pricing

* Flash sale handling with real-time updates
* Stock-based availability logic
* Price adjustments based on demand/events

---

### 🔹 Data Persistence & Session Handling

* Local storage + backend sync
* Bargain and cart state persistence
* Session recovery mechanisms

---

### 🔹 Additional Features

* Fake review detection/removal (testing module)
* Duplicate order prevention
* Firebase integration (optional modules)
* Chatbot-assisted interactions (experimental)

---

## 🛠️ Tech Stack

**Frontend:**

* HTML, CSS, JavaScript
* Tailwind CSS

**Backend:**

* Node.js

**Other Tools & Integrations:**

* Firebase (for authentication / optional features)
* LocalStorage (session persistence)
* REST APIs

---

## 🧠 System Design Highlights

* Designed a **real-time negotiation workflow** simulating marketplace bargaining
* Implemented **state synchronization** between cart, bargaining module, and orders
* Built modular architecture for:

  * Bargaining engine
  * Cart management
  * Vendor discovery
* Ensured scalability for handling multiple vendors and concurrent users

---

## 📸 Screenshots

## 📸 Screenshots & Flow Walkthrough

---

# 🧑‍💼 Buyer Side (Demand Flow)

### 🏠 Homepage

![Buyer Home](./screenshots/buyer-home.png)

---

### 🔍 Find Items / Marketplace

![Find Items](./screenshots/buyer-find-items.png)

---

### 📍 Nearby Suppliers (Geolocation)

![Geolocation](./screenshots/buyer-geolocation.png)

---

### ⚡ Flash Sale

![Flash Sale](./screenshots/buyer-flashsale.png)

---

### 💬 Bargaining (Start)

![Bargain Start](./screenshots/buyer-bargain-start.png)

---

### 🔄 Live Bargaining

![Live Bargain](./screenshots/buyer-bargain.png)

---

### 💰 Before Bargain

![Before Bargain](./screenshots/buyer-before-bargain.png)

---

### ✅ Final Bargained Price

![Final Bargain](./screenshots/buyer-bargain-final.png)

---

### 🛒 Cart (After Bargain)

![Cart](./screenshots/buyer-cart-after-bargain.png)

---

### 📦 Order Summary

![Order](./screenshots/buyer-order.png)

---

# 🏪 Supplier Side (Supply Flow)

### 🏠 Dashboard

![Supplier Dashboard](./screenshots/supplier-dashboard.png)

---

### ⚡ Flash Sale Management

![Flash Sale](./screenshots/supplier-flash-sale.png)

---

### 💬 Bargaining Requests

![Bargain Requests](./screenshots/supplier-bargain-requests.png)

---

### 📦 Deliverables / Orders

![Deliverables](./screenshots/supplier-deliverables.png)

---

### ⭐ Reviews

![Reviews](./screenshots/supplier-reviews.png)


---

## ⚙️ Installation & Setup

```bash
# Clone the repository
git clone https://github.com/your-username/vendor-mitra.git

# Navigate to project folder
cd vendor-mitra

# Install dependencies
npm install

# Run the server
npm start
```

---

## 📂 Project Structure (Simplified)

```
src/
├── components/
├── services/
├── utils/
├── bargaining/
├── cart/
├── vendor/
```

---

## 🚧 Future Improvements

* WebSocket-based real-time negotiation (instead of polling)
* AI-based price recommendation system
* Payment gateway integration
* Advanced analytics dashboard for vendors
* Scalable cloud deployment

---

## 🎯 Use Case

* Small businesses sourcing products from local vendors
* Wholesale marketplaces
* Supplier negotiation platforms

---

## 👤 Author

**Manya Sondhi**
B.E. Computer Science (AI & ML)

---

## ⭐ Why This Project Stands Out

* Unique **real-time bargaining engine**
* Combines **marketplace + negotiation + geolocation**
* Focused on solving real B2B inefficiencies
* Built with scalability and modularity in mind

---

## 📌 Note

This project is actively under development with continuous feature additions and optimizations.

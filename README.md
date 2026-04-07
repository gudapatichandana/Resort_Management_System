# 🏰 Ember Estate - Luxury Resort Management System

![Ember Estate Banner](https://media.cntraveler.com/photos/5e5e9a3617b1dc0008f2fbfe/4:3/w_2664,h_1998,c_limit/EauPalmBeachResort&Spa-PalmBeachFlorida-2020-5.jpg)

**Ember Estate** is a comprehensive, full-featured resort management application designed to deliver a high-end, immersive digital experience for luxury hospitality. Developed with a focus on both guest engagement and operational efficiency, it bridges the gap between sophisticated aesthetics and functional utility.

---

## 🚀 Experience the Demo

The application is currently served locally. You can experience the full guest and staff workflow by navigating to the home page.

![Verification Recording](file:///Users/harini/.gemini/antigravity/brain/617e099e-7df3-466e-9fdf-060d982e9284/resort_management_system_verification_1775570260746.webp)

---

## ✨ Core Modules & Features

### 🏨 Guest Experience & Navigation
- **Immersive Landing Page**: Utilizes scroll-reveal technology and dynamic image carousels to showcase the resort's premium atmosphere.
- **Suite Showcase**: Detailed catalog of luxury accommodations ranging from the unique *Poseidon Underwater Suite* to the *Presidential Suite*.
- **Integrated Booking**: A streamlined reservation system that captures guest details, room preferences, and stay duration.

### 🍽️ Savory POS (Point of Sale) System
Located in the **Restaurant** module, this is a powerful tool for table-side ordering and billing:
- **Interactive Menu Navigation**: Side-by-side view allowing guests/staff to browse Starters, Main Courses, Desserts, and Drinks simultaneously.
- **Real-time Order Management**: Dynamically add or remove dishes with instant price calculation.
- **Intelligent Billing Logic**: JavaScript-driven calculations that handle unit prices and quantities with validation.
- **Room Integration**: Orders are directly linked to room numbers for seamless property-wide charging.

### 🏄 Activities & Lifestyle
- **Curated Experience Guide**: A visual guide to the resort's lifestyle offerings, encouraging guest engagement with local attractions and internal amenities.

---

## 📂 Comprehensive Project Architecture

The project is built as a **full-stack application** with a Node.js backend and SQLite database.

```text
Resort-System/
│
├── 🖥️  Backend
│   ├── server.js             # Express server — serves static files & REST API
│   ├── database.js           # SQLite setup, table creation & DB connection
│   ├── database.sqlite       # Auto-generated database file (created on first run)
│   └── package.json          # Node.js project manifest & dependencies
│
├── 📄  Core Pages
│   ├── index.html            # Landing page — home of Ember Estate
│   ├── RestaurantMain.html   # Restaurant POS — side-by-side menu & billing
│   ├── yy.html               # Room showcase — all suite types
│   ├── Activities.html       # Resort activities & lifestyle guide
│   └── admin.html            # 🔒 Staff Admin Dashboard (orders & bookings)
│
├── 📋  Functional Components
│   ├── bill.html             # Billing engine — order building & API submission
│   ├── form.html             # Room reservation form — saves to backend
│   ├── Starters.html         # Menu: Starters
│   ├── Main Course.html      # Menu: Main Course
│   ├── Desserts.html         # Menu: Desserts
│   ├── Drinks.html           # Menu: Drinks
│   └── Thank You.html        # Order confirmation page
│
├── 🎨  Stylesheets
│   ├── index.css             # Main landing page styles
│   ├── styles.css            # Shared component styles
│   ├── front.css             # Rooms page styles
│   └── form.css              # Booking form styles
│
└── 🖼️  Assets
    └── *.jpeg / *.gif        # High-resolution resort imagery & brand logo
```

---

## 🛠️ Technical Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend** | HTML5, CSS3, JavaScript (ES6+) | UI structure, styling, interactivity |
| **UI Library** | jQuery + Select2 | Searchable POS dropdown menu |
| **Backend** | Node.js + Express.js | REST API server |
| **Database** | SQLite3 | Persistent local data storage |
| **Middleware** | CORS, body-parser | Cross-origin requests & JSON parsing |

### 🔌 REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/orders` | Save a new restaurant order |
| `GET` | `/api/orders` | Retrieve all orders |
| `POST` | `/api/bookings` | Save a new room reservation |
| `GET` | `/api/bookings` | Retrieve all reservations |

---

## 🚀 Getting Started — How to Run

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or above)
- npm (comes bundled with Node.js)

### Step 1 — Clone the Repository
```bash
git clone https://github.com/gudapatichandana/Resort-System.git
cd Resort-System
```

### Step 2 — Install Backend Dependencies
```bash
npm install
```
This installs the following packages automatically:
- `express` — web framework
- `sqlite3` — local database
- `cors` — cross-origin support
- `body-parser` — JSON request parsing

### Step 3 — Start the Server
```bash
node server.js
```
You should see:
```
Server is running on http://localhost:3000
Connected to the SQLite database.
```

### Step 4 — Open the Application
| URL | Description |
|---|---|
| `http://localhost:3000` | Main guest-facing website |
| `http://localhost:3000/admin.html` | Staff Admin Dashboard |

> **Note**: The `database.sqlite` file is created automatically on first run. All bookings and orders will persist even after restarting the server.

---

## 🚧 Roadmap & Future Enhancements

- [x] **Backend Integration**: Node.js/Express server with SQLite database.
- [x] **Admin Dashboard**: Centralized real-time view for resort staff.
- [ ] **Payment Gateway**: Integration with Stripe or PayPal for online payments.
- [ ] **Authentication**: Staff login system to protect the admin dashboard.
- [ ] **PWA Support**: Offline menu browsing via Progressive Web App.

---


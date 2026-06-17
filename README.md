# 🌟 Store Rating Platform

A premium, full-stack Role-Based Access Control (RBAC) web application that allows users to discover stores, submit ratings, and helps store owners track their performance. The system is managed by a System Administrator through a powerful dashboard.

## 🚀 Features

### 🛡️ System Admin Dashboard
* **Analytics Overview:** Real-time stats on total users, stores, ratings, and average ratings.
* **User Management:** Add, view, edit, and delete users across the platform.
* **Store Management:** Create stores, assign them to Store Owners, and delete them.
* **Real-time Monitoring:** View the latest ratings submitted by users across all stores.

### 🏪 Store Owner Dashboard
* **Store Performance:** Track average store rating, total ratings, and total unique users rated.
* **Feedback Tracking:** View all recent and historical ratings received for their assigned store.
* **Profile Management:** Update account details and securely change passwords.

### 👤 Normal User Dashboard
* **Explore Stores:** Search stores by name or address and sort them (A-Z, Z-A, Rating High-Low).
* **Interactive Rating System:** Submit new 1-5 star ratings or edit previously submitted ratings.
* **My Ratings:** A dedicated tab to view history of all stores rated by the user.

### 🔒 Security & UI
* **Authentication:** Secure JWT-based login/signup with bcrypt password hashing.
* **Role-based Routing:** Protected frontend routes and backend API endpoints based on user roles (`NORMAL_USER`, `STORE_OWNER`, `SYSTEM_ADMIN`).
* **Premium Landing Page:** A modern, smooth-scrolling home page explaining features and "How it works".

---

## 🛠️ Tech Stack

**Frontend:**
* React.js
* React Router DOM (Routing)
* Axios (API Requests)
* Context API (State Management)
* Pure CSS / Inline Styles (Custom Premium UI)

**Backend:**
* Node.js & Express.js
* Prisma ORM
* PostgreSQL (Database)
* JSON Web Tokens (JWT) & bcryptjs (Security)

---

## 📸 Screenshots

*(Replace these placeholder links with actual screenshots of your project once pushed to GitHub)*

| Landing Page | User Dashboard |
| :---: | :---: |
| ![Landing Page](https://via.placeholder.com/500x300?text=Landing+Page+Screenshot) | ![User Dashboard](https://via.placeholder.com/500x300?text=User+Dashboard+Screenshot) |

| Admin Dashboard | Store Owner Dashboard |
| :---: | :---: |
| ![Admin Dashboard](https://via.placeholder.com/500x300?text=Admin+Dashboard+Screenshot) | ![Owner Dashboard](https://via.placeholder.com/500x300?text=Store+Owner+Dashboard) |

---

## ⚙️ Local Installation & Setup

Follow these steps to run the project locally on your machine.

### Prerequisites
* Node.js installed
* PostgreSQL installed and running

### 1. Clone the repository
```bash
git clone [https://github.com/yourusername/store-rating-platform.git](https://github.com/yourusername/store-rating-platform.git)
cd store-rating-platform

2. Backend Setup
Bash
cd backend
npm install
Create a .env file in the backend folder and add the following:

Code snippet
PORT=5000
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/YOUR_DB_NAME?schema=public"
JWT_SECRET="your_super_secret_jwt_key"
Run Prisma Migrations to set up the database schema:

Bash
npx prisma migrate dev --name init
Start the backend server:

Bash
npm run dev
3. Frontend Setup
Open a new terminal window/tab:

Bash
cd frontend
npm install
npm start
The application will open at http://localhost:3000.

📂 Folder Structure
Plaintext
📦 store-rating-platform
 ┣ 📂 backend
 ┃ ┣ 📂 controllers    # Business logic for auth, admin, and stores
 ┃ ┣ 📂 middlewares    # JWT role verification
 ┃ ┣ 📂 prisma         # Schema and migrations
 ┃ ┣ 📂 routes         # Express API routes
 ┃ ┣ 📜 server.js      # Entry point for backend
 ┃ ┗ 📜 .env           # Environment variables
 ┣ 📂 frontend
 ┃ ┣ 📂 src
 ┃ ┃ ┣ 📂 components   # Reusable UI components
 ┃ ┃ ┣ 📂 context      # AuthContext for global state
 ┃ ┃ ┣ 📂 pages        # Dashboards, Home, Login, Register
 ┃ ┃ ┣ 📜 App.js       # App routing
 ┃ ┃ ┗ 📜 index.js     # React DOM render
 ┃ ┗ 📜 package.json
 ┗ 📜 README.md


Built with ❤️ by Anway Yerawar

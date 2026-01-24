# R.D. Fin Enterprises - Loan Management Website

A comprehensive MERN stack loan management platform founded by **Gyanendra Narayan Singh**.

## 🚀 Features

- **Public Pages**: Home, About, Loan Products, Contact
- **User Portal**: Registration, Login, Dashboard, Loan Application
- **EMI Calculator**: Interactive calculator with amortization schedule
- **Multi-step Application**: 5-step loan application form
- **Admin Panel**: Dashboard, User Management, Application Review (API ready)
- **Responsive Design**: Mobile-first, works on all devices

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, React Router
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Auth**: JWT-based authentication
- **Styling**: Custom CSS with design system
- **Icons**: Lucide React

## 📦 Installation

1. **Install all dependencies**:
   ```bash
   npm run install:all
   ```

2. **Set up MongoDB**: Make sure MongoDB is running locally on port 27017

3. **Seed the database** (optional):
   ```bash
   npm run seed
   ```
   This creates an admin user and sample loan products.

## 🏃 Running the Application

**Development mode** (runs both server and client):
```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 📁 Project Structure

```
rd-fin-enterprises/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React context (Auth)
│   │   └── styles/         # CSS files
│   └── index.html
├── server/                 # Express backend
│   ├── config/             # Database config
│   ├── middleware/         # Auth, error handling
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API routes
│   └── server.js
└── package.json            # Root package
```

## 🔐 Default Admin Login

After running the seeder:
- **Email**: admin@rdfinent.com
- **Password**: Admin@123

## 📧 Contact

- **Email**: contact@rdfinent.com
- **Support**: support@rdfinent.com

---

© 2024 R.D. Fin Enterprises. Founded by Gyanendra Narayan Singh.

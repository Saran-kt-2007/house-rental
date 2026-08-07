# HouseHub - House Rent Management System
   [![Google Drive].(https://img.shields.io/badge/Google%20Drive-Folder-yellow?style=for-the-badge&logo=googledrive)](https://drive.google.com/drive/folders/1Vk5B2YZVAmcqq09trbekC39oh81dqDez?usp=sharing)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-blue?style=for-the-badge&logo=github)](https://github.com/itxsaran2007-source/house-rental-management)
[![Live Demo](https://img.shields.io/badge/Live-Demo-green?style=for-the-badge&logo=googlechrome)](https://itxsaran2007-source.github.io/house-rental-management/)


---

## 🔗 Project Quick Links for Mentor Review
 **Google Drive Folder**: [https://drive.google.com/drive/folders/1Vk5B2YZVAmcqq09trbekC39oh81dqDez](https://drive.google.com/drive/folders/1Vk5B2YZVAmcqq09trbekC39oh81dqDez?usp=sharing)
- **GitHub Repository**: [https://github.com/itxsaran2007-source/house-rental-management](https://github.com/itxsaran2007-source/house-rental-management)
- **Live Demo Link**: [https://itxsaran2007-source.github.io/house-rental-management/](https://itxsaran2007-source.github.io/house-rental-management/)
- **Local Host URL**: `http://localhost:5000`

---

## 📌 Project Overview

HouseHub is a powerful and user-centric house rental application designed to revolutionize the way people engage with the real estate market. Whether you're searching for a home to rent, planning to sell your property, or working as a real estate professional, HouseHub offers a seamless, all-in-one platform to meet your needs. With a focus on simplifying the often overwhelming and time-consuming process of property transactions, the app provides users with detailed listings, real-time market insights, and comprehensive property data to support well-informed decision-making. Its advanced search capabilities, including filters based on location, price, and amenities, as well as features like virtual tours, make finding the right property easier and faster. Beyond search functionality, HouseHub facilitates every step of the real estate journey — from connecting buyers with sellers and renters with landlords, to assisting in negotiations and streamlining paperwork. It also serves as a valuable marketing and client outreach tool for real estate agents and brokers. By promoting transparency through clear, accurate information and ensuring 24/7 accessibility across devices, HouseHub creates a reliable and convenient digital marketplace for all real estate stakeholders.

---

## 🛠️ Skills Required

- **HyperText Markup Language (HTML)**
- **Cascading Style Sheets (CSS)**
- **JavaScript (Programming Language)**
- **React.js (Javascript Library)**
- **Node.js (Javascript Library)**
- **Express.js (Javascript Library)**
- **MongoDB**

**Mentor**: No mentor assigned yet

---

## 📊 Project Stats

- **Epics**: Total Epics: 6
- **Stories & Subtasks**: Total Tasks: 19 | Total Subtasks: 0

---

## 📋 Instructions & Guidelines

### 1. Environment Setup
- Install Node.js, MongoDB, and Git.
- Set up the backend with Express, Mongoose, bcryptjs, jsonwebtoken, cors, and dotenv.
- Set up the frontend with React, Axios, React Router, and Bootstrap.
- Configure `.env` for database connectivity and JWT secret.

### 2. Database Design
- Use MongoDB to store user, property, and booking data.
- Collections: `Users`, `Properties`, `Bookings`.
- Each property links to a user (owner), while bookings map users to properties.

### 3. Application Development
- Develop modules:
  - User Registration and Login
  - Property Browsing and Search
  - Filter by Location, Price, Type
  - Property Listing and Admin Approval
  - Dynamic Dashboard for user and admin roles
- Implement full CRUD operations, routing, and validation across entities.

### 4. Role-Based Security
- Use JWT authentication and role-based authorization.
- Define user and admin roles with access control on routes.
- Encrypt passwords and manage sessions securely.

### 5. Frontend Integration
- Design the interface using React and Bootstrap.
- Include navigation bars, property listings, search panels, forms, and alerts.
- Integrate Axios for API calls and React Router for navigation.

### 6. Testing & Validation
- Test all CRUD modules, authentication, and form submissions.
- Validate search accuracy, data persistence, and admin workflows.
- Ensure responsiveness across devices and browsers.

### 7. Monitoring & Optimization
- Optimize MongoDB queries for performance.
- Enable logging and exception handling in Express.
- Refactor controllers and routes for scalability and maintainability.

---

## 🎯 Outcome

By completing this project, you will:
- Build a real-world full-stack MERN web app
- Implement role-based authentication and CRUD operations
- Create a responsive, data-driven UI
- Gain skills in backend design, security, and modular architecture

---

## 📐 PROJECT ARCHITECTURE

### Technical Architecture Overview

```
+-------------------------------------------------------------------------+
|                               CLIENT LAYER                              |
|   React.js / HTML5 / CSS3 / JavaScript Single Page App & Responsive UI   |
+------------------------------------+------------------------------------+
                                     |
                          REST API Requests (Axios / JSON)
                                     v
+-------------------------------------------------------------------------+
|                               SERVER LAYER                              |
|   Node.js + Express.js Web Application Framework                        |
|   - Router & Controller Middleware                                      |
|   - Authentication & Authorization (JWT + bcryptjs)                     |
|   - Request Validation & Central Error Handling                         |
+------------------------------------+------------------------------------+
                                     |
                          Database Operations (Mongoose ORM)
                                     v
+-------------------------------------------------------------------------+
|                              DATABASE LAYER                             |
|   MongoDB Enterprise / Atlas NoSQL Database                             |
|   - Collections: Users, Properties, Bookings                            |
+-------------------------------------------------------------------------+
```

---

## ⚡ TECHNICAL ARCHITECTURE

- **Frontend Layer**: Modular component layout, JWT session state management, Axios client API module, and responsive CSS token system.
- **Backend Layer**: Express.js server utilizing the Model-View-Controller pattern, separate endpoint routers, custom middleware, and Mongoose database connection.
- **Middleware Pipeline**: `cors`, `express.json()`, `authMiddleware`, `adminMiddleware`, and centralized error logging.

---

## 🗄️ ER-Diagram (Entity-Relationship)

```mermaid
erDiagram
    USERS ||--o{ PROPERTIES : "owns & listings"
    USERS ||--o{ BOOKINGS : "makes reservations"
    PROPERTIES ||--o{ BOOKINGS : "associated bookings"

    USERS {
        ObjectId _id PK
        string name
        string email
        string password
        string role "user | owner | admin"
        date createdAt
        date updatedAt
    }

    PROPERTIES {
        ObjectId _id PK
        ObjectId owner_id FK
        string title
        string description
        string category "Apartment | House | Villa | Studio"
        number price
        string location
        string image_url
        boolean is_available
        boolean is_approved
        date createdAt
    }

    BOOKINGS {
        ObjectId _id PK
        ObjectId property_id FK
        ObjectId user_id FK
        date start_date
        date end_date
        number total_price
        string status "pending | confirmed | cancelled"
        date createdAt
    }
```

---

## ✨ FEATURES

1. **Authentication & Session Security**: JWT user registration, password encryption with `bcryptjs`, and session authorization.
2. **Property Search & Discovery**: Dynamic filtering by location, price threshold, house type, and immediate availability.
3. **Owner Listing Management**: Property listing creation, amenity selection, pricing details, and availability management.
4. **Admin Moderation & Approval**: Full administrative control for property listing approval/rejection and user governance.
5. **Interactive Booking System**: Stay date selection, real-time rental price calculations, and reservation management.
6. **Role-Based Dynamic Dashboards**: Customized role dashboards tailored for Tenants, Landlords, and Administrators.

---

## 👥 ROLES AND RESPONSIBILITIES

| Role | Access Level | Key Capabilities |
|---|---|---|
| **Guest / Visitor** | Read-Only | Browse listings, view property details, search and filter. |
| **Tenant / User** | Authenticated User | Book properties, view booking history, manage user profile. |
| **Landlord / Owner** | Authenticated Owner | Post new house listings, update availability, track property inquiries. |
| **Admin** | Super Administrator | Approve listings, manage all bookings & users, view platform dashboard metrics. |

---

## 🔄 User Flow

```
[ Visitor Access ] ---> [ Browse & Search Properties ]
                               |
                               v
                     [ Register / Login ]
                               |
            +------------------+------------------+
            |                                     |
    [ User / Tenant Flow ]               [ Owner / Admin Flow ]
            |                                     |
    [ View Details & Select Dates ]       [ Add / Approve Property Listing ]
            |                                     |
    [ Submit Booking Request ]            [ Manage Reservations & Status ]
            |                                     |
    [ Confirmation & Receipts ]           [ Platform Analytics Dashboard ]
```

---

## 🏛️ MVC PATTERN IMPLEMENTATION

- **Model**: Mongoose schemas defining data structures and database interactions (`User.js`, `Property.js`, `Booking.js`).
- **View**: Responsive views and HTML5 templates (`index.html`, `catalog.html`, `booking.html`, `dashboard.html`, `admin_properties.html`).
- **Controller**: Business logic and REST API endpoints (`authController.js`, `propertyController.js`, `bookingController.js`, `userController.js`).

---

## 📁 PROJECT SETUP AND CONFIGURATION

### Creating Project Folder
```bash
mkdir house-rental-management
cd house-rental-management
```

### Client setup (installing react app / frontend setup)
```bash
cd frontend
npm init -y
npm install axios react-router-dom bootstrap
```

### Server setup (npm init)
```bash
cd ../backend
npm init -y
npm install express mongoose bcryptjs jsonwebtoken cors dotenv
npm install --save-dev nodemon
```

---

## 💻 BACKEND DEVELOPMENT

### Backend Structure
```
backend/
├── config/
│   └── db.js            # MongoDB connection logic
├── controllers/
│   ├── authController.js    # Auth & JWT management
│   ├── propertyController.js# Property CRUD & approval workflow
│   ├── bookingController.js # Reservation management
│   └── userController.js    # User profiles & administration
├── middleware/
│   ├── auth.js          # Authentication check
│   └── admin.js         # Authorization check
├── models/
│   ├── User.js          # User model schema
│   ├── Property.js      # Property model schema
│   └── Booking.js       # Booking model schema
├── routes/
│   ├── authRoutes.js
│   ├── propertyRoutes.js
│   ├── bookingRoutes.js
│   └── userRoutes.js
├── .env                 # Environment secrets
├── app.js               # Express application init
└── server.js            # Server entry point
```

### Development and Explanation
- Built using Node.js and Express.js framework.
- Restful endpoints for Users, Properties, and Bookings.
- Secure access control using JSON Web Tokens (JWT) and `bcrypt` password encryption.

---

## 🗄️ DATABASE DEVELOPMENT

### Config MongoDB
Environment setup via `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/HouseHub_db
JWT_SECRET=your_jwt_secret_key
```

### Create Database Connection (`config/db.js`)
```javascript
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
```

### Create Schema and Models
- **User Model**: Name, email, hashed password, role (`user`, `owner`, `admin`).
- **Property Model**: Owner ID, title, description, category, price, location, images, availability, admin approval status.
- **Booking Model**: Property ID, User ID, stay start/end dates, total price, reservation status.

---

## 🎨 FRONTEND DEVELOPMENT

### Frontend Structure
```
frontend/
├── assets/              # Media assets & images
├── css/                 # Custom layout & design styling
├── js/                  # Client-side scripts & API integration
├── index.html           # Landing homepage
├── catalog.html         # Property discovery & search filtering page
├── booking.html         # Reservation & booking page
├── dashboard.html       # User & owner management dashboard
└── admin_properties.html# Admin property moderation panel
```

### Development and Explanation
- Dynamic interface with responsive design across mobile, tablet, and desktop viewports.
- Integrated Axios client API handlers for asynchronous data fetching.

---

## 🚀 PROJECT EXECUTION

### Steps of Execution
1. Clone repository:
   ```bash
   git clone https://github.com/itxsaran2007-source/house-rental-management.git
   ```
2. Start backend server:
   ```bash
   cd backend
   npm install
   npm start
   ```
3. Host/Launch frontend interface:
   - Access `http://localhost:5000` or open `frontend/index.html`.

### Demo Screenshots
- **Landing Page (`index.html`)**: Interactive homepage banner with features showcase.
- **Property Catalog (`catalog.html`)**: Filter properties by location, price, and type.
- **Booking Checkout (`booking.html`)**: Date range selection with price calculation.
- **Dashboard (`dashboard.html`)**: Manage active bookings and listed properties.
- **Admin Moderation (`admin_properties.html`)**: Admin listing approval panel.

### Demo Links
- 📦 **GitHub Repository**: [https://github.com/itxsaran2007-source/house-rental-management](https://github.com/itxsaran2007-source/house-rental-management)
- 🌐 **Live Demo URL**: [https://itxsaran2007-source.github.io/house-rental-management/](https://itxsaran2007-source.github.io/house-rental-management/)
- 💻 **Local Host Server**: `http://localhost:5000`

---
*Created for mentor review and evaluation.*


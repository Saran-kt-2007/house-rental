# HouseHub - Comprehensive Project Overview & Architecture Documentation

## 🔗 Mentor Evaluation Links

- **GitHub Repository**: [https://github.com/itxsaran2007-source/house-rental-management](https://github.com/itxsaran2007-source/house-rental-management)
- **Live Demo Link**: [https://itxsaran2007-source.github.io/house-rental-management/](https://itxsaran2007-source.github.io/house-rental-management/)
- **Local Server Endpoint**: `http://localhost:5000`

---

## 📌 1. Project Overview
HouseHub is a powerful and user-centric house rental application designed to revolutionize the way people engage with the real estate market. Whether you're searching for a home to rent, planning to sell your property, or working as a real estate professional, HouseHub offers a seamless, all-in-one platform to meet your needs. With a focus on simplifying the often overwhelming and time-consuming process of property transactions, the app provides users with detailed listings, real-time market insights, and comprehensive property data to support well-informed decision-making. Its advanced search capabilities, including filters based on location, price, and amenities, as well as features like virtual tours, make finding the right property easier and faster. Beyond search functionality, HouseHub facilitates every step of the real estate journey — from connecting buyers with sellers and renters with landlords, to assisting in negotiations and streamlining paperwork. It also serves as a valuable marketing and client outreach tool for real estate agents and brokers. By promoting transparency through clear, accurate information and ensuring 24/7 accessibility across devices, HouseHub creates a reliable and convenient digital marketplace for all real estate stakeholders.

---

## 🛠️ 2. Skills Required
- **HyperText Markup Language (HTML)**
- **Cascading Style Sheets (CSS)**
- **JavaScript (Programming Language)**
- **React.js (Javascript Library)**
- **Node.js (Javascript Library)**
- **Express.js (Javascript Library)**
- **MongoDB**

**Mentor**: No mentor assigned yet

---

## 📊 3. Project Stats
- **Epics**: Total Epics: 6
- **Stories & Subtasks**: Total Tasks: 19 | Total Subtasks: 0

---

## 📋 4. Instructions & Core Workflow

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

## 🎯 5. Outcome
By completing this project, you will:
- Build a real-world full-stack MERN web app
- Implement role-based authentication and CRUD operations
- Create a responsive, data-driven UI
- Gain skills in backend design, security, and modular architecture

---

## 📐 6. PROJECT ARCHITECTURE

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

## ⚡ 7. TECHNICAL ARCHITECTURE

- **Frontend Architecture**: Built using modular UI components, state management for JWT authentication session state, Axios for asynchronous API communication, and CSS grid/flexbox for multi-device responsiveness.
- **Backend Architecture**: Layered MVC structure separating route handlers, controller logic, data abstraction models (Mongoose schemas), and security middleware.
- **Middleware Pipeline**:
  - `cors`: Handles cross-origin request policies.
  - `express.json()`: Parses incoming JSON payload bodies.
  - `authMiddleware`: Verifies JWT tokens and populates `req.user`.
  - `adminMiddleware`: Enforces role-based route permissions for administrator actions.
  - `errorHandlerMiddleware`: Catches exceptions and returns standardized JSON error responses.

---

## 🗄️ 8. ER-Diagram (Entity-Relationship)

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

## ✨ 9. FEATURES

1. **Authentication & Session Security**: User registration, login with bcrypt password hashing, and JWT token issuance.
2. **Property Discovery & Search**: Full property browsing, live search inputs, and dynamic filter controls by location, price range, property type, and availability.
3. **Property Listing & Owner Management**: Landlords and property owners can post property listings, specify amenities, pricing, and update availability status.
4. **Admin Moderation & Approval Workflow**: Admins review submitted listings with one-click approve/reject actions and manage system users and bookings.
5. **Interactive Booking Engine**: Renters can select check-in/check-out dates, automatically calculate total costs, and manage booking status.
6. **Role-Based Dynamic Dashboards**: Separate tailored views and actions for Tenants, Owners, and System Admins.

---

## 👥 10. ROLES AND RESPONSIBILITIES

| Role | Access Level | Primary Responsibilities & Capabilities |
|---|---|---|
| **Guest / Visitor** | Public Read-Only | Search listings, filter properties by price/location/type, view detailed property pages. |
| **Tenant / User** | Authenticated User | Reserve properties, manage booking reservations, update profile details. |
| **Property Owner** | Authenticated Landlord | Submit property listings, toggle availability, manage incoming booking inquiries. |
| **Admin** | Administrator | Approve or reject pending property listings, manage user accounts, oversee all bookings and analytics. |

---

## 🔄 11. User Flow

```
+------------------+
| Visitor Browses  |
| Property Catalog |
+--------+---------+
         |
         v
+------------------+     No     +------------------+
| User Logged In?  +----------->+  Register / Login|
+--------+---------+            +--------+---------+
         | Yes                           |
         v                               v
+--------------------------------------------------+
|                   Role Selection                 |
+--------+-------------------+---------------------+
         |                   |                     |
         v                   v                     v
+------------------+ +-------------------+ +-------------------+
|  Tenant Flow     | |   Owner Flow      | |   Admin Flow      |
| - Select Dates   | | - Submit Listing  | | - Review Listings |
| - Book Property  | | - Set Price/Loc   | | - Approve/Reject  |
| - View History   | | - Track Bookings  | | - Manage Users    |
+------------------+ +-------------------+ +-------------------+
```

---

## 🏛️ 12. MVC PATTERN

The application follows the Model-View-Controller pattern:
- **Model**: Mongoose schemas defining data structures, validations, and database interactions (`User.js`, `Property.js`, `Booking.js`).
- **View**: Responsive frontend views, components, and pages (`index.html`, `catalog.html`, `booking.html`, `dashboard.html`, `admin_properties.html`).
- **Controller**: Express controller functions handling business logic, API requests, and responses (`authController.js`, `propertyController.js`, `bookingController.js`, `userController.js`).

---

## 📁 13. PROJECT SETUP AND CONFIGURATION

### Creating Project Folder
```bash
mkdir house-rental-management
cd house-rental-management
```

### Client setup (installing react app / frontend setup)
```bash
# Initialize frontend application directory
cd frontend
npm init -y
# Install dependencies (Axios, React Router, Bootstrap, etc.)
npm install axios react-router-dom bootstrap
```

### Server setup (npm init)
```bash
# Initialize backend application directory
cd ../backend
npm init -y
# Install backend dependencies
npm install express mongoose bcryptjs jsonwebtoken cors dotenv
npm install --save-dev nodemon
```

---

## 💻 14. BACKEND DEVELOPMENT

### Backend Structure
```
backend/
├── config/
│   └── db.js            # MongoDB connection logic
├── controllers/
│   ├── authController.js    # Registration, login, JWT token auth
│   ├── propertyController.js# Property CRUD & approval workflow
│   ├── bookingController.js # Reservation creation & status management
│   └── userController.js    # User profile & administration
├── middleware/
│   ├── auth.js          # JWT authentication middleware
│   └── admin.js         # Admin authorization middleware
├── models/
│   ├── User.js          # User collection schema
│   ├── Property.js      # Property collection schema
│   └── Booking.js       # Booking collection schema
├── routes/
│   ├── authRoutes.js    # Auth API endpoints
│   ├── propertyRoutes.js# Property API endpoints
│   ├── bookingRoutes.js # Booking API endpoints
│   └── userRoutes.js    # User API endpoints
├── .env                 # Environment variables
├── app.js               # Express application configuration
└── server.js            # Node HTTP server entry point
```

### Development and Explanation
- **Express Server Configuration (`app.js`)**: Imports middleware, parses JSON bodies, handles CORS headers, mounts modular routes, and sets up global error handling.
- **Security & Authorization**: `authController` uses `bcryptjs` for secure password hashing and issues signed JWT tokens upon login. Protects endpoints via `auth` and `admin` middleware.
- **RESTful Endpoints**:
  - `POST /api/auth/register` & `POST /api/auth/login`
  - `GET /api/properties`, `POST /api/properties`, `PUT /api/properties/:id`, `DELETE /api/properties/:id`
  - `PATCH /api/properties/:id/approve` (Admin only)
  - `POST /api/bookings`, `GET /api/bookings`, `PUT /api/bookings/:id/status`

---

## 🗄️ 15. DATABASE DEVELOPMENT

### Config MongoDB
Environment variables configured in `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/HouseHub_db
JWT_SECRET=your_super_secret_jwt_key
```

### Create database connection (`config/db.js`)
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
    console.error(`Database Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
```

### Create Schema and Models
1. **User Schema**: Fields for `name`, `email` (unique, lowercase), `password` (hashed), `role` (`user`, `owner`, `admin`), timestamps.
2. **Property Schema**: Fields for `owner_id` (ref User), `title`, `description`, `category`, `price`, `location`, `image_url`, `is_available`, `is_approved`, timestamps.
3. **Booking Schema**: Fields for `property_id` (ref Property), `user_id` (ref User), `start_date`, `end_date`, `total_price`, `status` (`pending`, `confirmed`, `cancelled`), timestamps.

---

## 🎨 16. FRONTEND DEVELOPMENT

### Frontend structure
```
frontend/
├── assets/              # Static media assets & images
├── css/                 # Custom CSS stylesheets & layout themes
│   ├── styles.css       # Main application styling & design tokens
│   └── responsive.css   # Responsive media queries
├── js/                  # Client-side scripts & API integrations
│   ├── api.js           # Axios API configuration & endpoints
│   ├── auth.js          # Login & registration handler scripts
│   └── main.js          # Dynamic UI interaction handlers
├── index.html           # Landing homepage & features preview
├── catalog.html         # Property discovery & search filtering page
├── booking.html         # Reservation & booking checkout page
├── dashboard.html       # User & owner management dashboard
└── admin_properties.html# Admin property moderation panel
```

### Development and Explanation
- **User Experience & Styling**: Styled using clean CSS styling tokens, flexbox grid layouts, dynamic filter sidebars, property card grid representations, and status badges.
- **Client API Integration**: Axios handles asynchronous requests with JWT token authorization headers automatically attached (`Bearer <token>`).
- **Responsive Layout**: Designed for seamless accessibility across desktops, tablets, and mobile devices.

---

## 🚀 17. PROJECT EXECUTION

### Steps of Execution
1. Clone the repository and navigate to the project directory:
   ```bash
   git clone https://github.com/itxsaran2007-source/house-rental-management.git
   cd house-rental-management
   ```
2. Start the backend server:
   ```bash
   cd backend
   npm install
   npm start
   ```
3. Open the frontend interface in browser or host locally:
   ```bash
   # Open frontend/index.html or serve on http://localhost:5000
   ```
4. Test application workflows:
   - Register a new account / Log in.
   - Search and filter properties by location, price, type.
   - Create property bookings or list new properties.
   - Log in as Admin to approve/reject property submissions.

### Demo Screenshots
- **Landing Page (`index.html`)**: Features property showcases, hero search banner, and navigation header.
- **Property Catalog (`catalog.html`)**: Interactive search bar, location/price/type filter controls, and grid of property cards.
- **Property Booking (`booking.html`)**: Detailed view of selected property, date picker, total cost calculation, and booking submit form.
- **Dashboard (`dashboard.html`)**: Personal user bookings, listing statuses, and account profile details.
- **Admin Moderation (`admin_properties.html`)**: Moderation table with status indicators and listing approval toggle switches.

### Demo Links
- **GitHub Repository**: [https://github.com/itxsaran2007-source/house-rental-management](https://github.com/itxsaran2007-source/house-rental-management)
- **Live Demo Link**: [https://itxsaran2007-source.github.io/house-rental-management/](https://itxsaran2007-source.github.io/house-rental-management/)
- **Local Application Host**: `http://localhost:5000`


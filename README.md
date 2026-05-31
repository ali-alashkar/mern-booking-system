# Booking System 📅

A comprehensive, full-stack appointment booking system built using the **MERN Stack** (MongoDB, Express, React, Node.js). The platform manages appointments, services, feedback, and multiple user roles: **User**, **Professional**, and **Admin**.

---

## 🚀 Features

### 🔐 Authentication & Authorization
- Secure registration and login with **bcrypt** password hashing.
- **JWT-based authentication** — token stored in both HTTP-only cookie and response body (flexible cross-origin support).
- **Role-Based Access Control (RBAC)**:
  | Role | Permissions |
  |---|---|
  | **User** | Browse services, book appointments, view/cancel own bookings, leave feedback |
  | **Professional** | Manage own services, view appointments assigned to them |
  | **Admin** | Full access to all services, appointments, and users |

### 📋 Service Management
- Full **CRUD** for services (Create, Read, Update, Delete).
- Professionals manage only their own services; Admins manage all.
- Search by name/description, filter by price range, sort by price.

### 📅 Appointment Booking
- Dynamic booking: select a **Professional** → choose from their **Services** → pick a **time slot**.
- Server-side **double-booking prevention** (same professional + time slot).
- Role-aware: users can book & cancel; professionals can view & update status; admins have full control.

### ⭐ Feedback & Reviews
- Users can rate professionals (1–5 stars) and leave comments after a **completed appointment**.
- Professional's average rating and review count are automatically recalculated on each submission.

### 👤 Profile Management
- View and update profile name/email.
- Upload and delete profile picture (processed with **Sharp**).
- Change password with current password verification.

### 📖 API Documentation (Swagger)
- Full **OpenAPI 3.0** documentation available at `/api-docs`.
- All endpoints documented with request bodies, response schemas, and role requirements.
- JWT authorization can be tested directly from the Swagger UI.

### 🚨 Global Error Handling
- Centralized Express error handler for consistent JSON error responses.
- Handles: Mongoose validation, duplicate keys, invalid ObjectIDs, JWT errors, and all unhandled exceptions.
- Stack traces included in `development` mode only.

---

## 🛠️ Tech Stack

**Backend:**
| Package | Purpose |
|---|---|
| **Node.js & Express.js** | RESTful API server |
| **MongoDB & Mongoose** | Database and schema modeling |
| **JSON Web Token (JWT)** | Authentication tokens |
| **Bcrypt.js** | Password hashing |
| **Joi** | Request payload validation |
| **Helmet** | HTTP security headers |
| **Multer & Sharp** | File upload and image processing |
| **swagger-jsdoc & swagger-ui-express** | Auto-generated API documentation |

**Frontend:**
| Package | Purpose |
|---|---|
| **React.js** | UI framework |
| **Bootstrap 5** | Responsive styling |
| **Axios** | API requests with interceptors |
| **Formik & Yup** | Form state and validation |
| **React Router** | Client-side routing |
| **React Hot Toast** | Notifications |

---

## 📁 Project Structure

```
Booking System/
├── booking-frontend/          # React Frontend Application
│   ├── public/
│   └── src/                   # Pages, Components, API instances
│
├── controllers/               # Business logic
│   ├── signcontroller.js      # Register, Login, Logout
│   ├── appointmentController.js
│   ├── serviceController.js
│   ├── feedbackController.js
│   └── profileController.js
│
├── middlewares/               # Express middlewares
│   ├── auth.js                # verifyToken + checkRole (JWT)
│   ├── errorHandler.js        # Global error handler
│   ├── upload.js              # Multer + Sharp image processing
│   └── validator.js           # Joi validation schemas
│
├── models/                    # Mongoose schemas
│   ├── usersModel.js
│   ├── professionalModel.js
│   ├── appointmentModel.js
│   ├── serviceModel.js
│   ├── feedbackModel.js
│   └── availabilityModel.js
│
├── routers/                   # Express route definitions
│   ├── signRouter.js
│   ├── appointmentRouter.js
│   ├── serviceRouter.js
│   ├── feedbackRouter.js
│   ├── profileRouter.js
│   └── userRouter.js
│
├── utils/
│   └── hashing.js             # bcrypt helpers
│
├── tests/                     # Jest + Supertest test files
├── uploads/                   # User-uploaded files (gitignored)
├── swagger.js                 # OpenAPI 3.0 specification
├── index.js                   # Main Express entry point
├── .env.example               # Environment variable template
└── package.json
```

---

## ⚙️ Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

```env
PORT=8000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/<dbname>
JWT_SECRET=your_strong_random_secret_here
NODE_ENV=development
```

> ⚠️ **Never commit your `.env` file.** It is listed in `.gitignore`.

---

## 💻 Running Locally

### Prerequisites
- [Node.js](https://nodejs.org/) v20+
- MongoDB (local or [Atlas](https://www.mongodb.com/atlas))

### 1. Backend Setup

```bash
# From the root directory
npm install
npm run dev        # Development (auto-reload)
# or
npm start          # Production
```

The API will run on **http://localhost:8000**

### 2. Frontend Setup

```bash
cd booking-frontend
npm install
npm start
```

The frontend will run on **http://localhost:3000**

### 3. Run Tests

```bash
npm test
```

---

## 📖 API Documentation

Once the backend is running, open your browser at:

> **http://localhost:8000/api-docs**

The interactive Swagger UI lets you explore and test every endpoint. To authenticate:
1. Call `POST /api/sign/login` and copy the returned `token`.
2. Click the **Authorize 🔒** button at the top of the page.
3. Enter `Bearer <your_token>` and click **Authorize**.

---

## 📡 API Endpoints Reference

### Auth — `/api/sign`
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/signup` | Public | Register a new account |
| POST | `/login` | Public | Login and receive JWT token |
| POST | `/logout` | Any | Clear session cookie |

### Appointments — `/api/appointments`
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/` | user, professional, admin | List appointments (role-filtered) |
| POST | `/` | user only | Book a new appointment |
| PUT | `/:id` | user, professional, admin | Update date/time/status |
| DELETE | `/:id` | user, professional, admin | Cancel an appointment |

### Services — `/api/services`
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/` | All authenticated | List services (role-filtered, searchable) |
| POST | `/` | professional, admin | Create a service |
| PUT | `/:id` | professional (own), admin | Update a service |
| DELETE | `/:id` | professional (own), admin | Delete a service |

### Feedback — `/api/feedback`
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/` | All authenticated | List feedback (role-filtered) |
| POST | `/` | user only | Submit a review (requires completed appointment) |

### Profile — `/api/profile`
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/` | Any authenticated | Get own profile |
| PUT | `/` | Any authenticated | Update name/email |
| POST | `/picture` | Any authenticated | Upload profile picture |
| DELETE | `/picture` | Any authenticated | Delete profile picture |
| PUT | `/password` | Any authenticated | Change password |

### Users — `/api/users`
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/professionals` | Any authenticated | List all professionals (for dropdowns) |

---

## 🚨 Error Handling

All API errors return a consistent JSON structure:

```json
{
  "success": false,
  "message": "Descriptive error message here"
}
```

| Scenario | HTTP Code |
|---|---|
| Validation failure (Joi / Mongoose) | 400 |
| Invalid credentials / token | 401 |
| Insufficient role permissions | 403 |
| Resource not found | 404 |
| Duplicate value (e.g. email) | 409 |
| Server/database error | 500 |

---

## 🔒 Security Highlights

- **Helmet.js** — sets secure HTTP headers automatically.
- **HTTP-only cookies** — prevent XSS access to JWT in production.
- **CORS** — restricted to `http://localhost:3000` in development.
- **Password hashing** — bcrypt with salt rounds of 12.
- **Input validation** — all request bodies validated with Joi before hitting the database.
- **Role enforcement** — every protected route uses `verifyToken` + `checkRole` middleware.
"# mern-booking-system" 
"# mern-booking-system" 

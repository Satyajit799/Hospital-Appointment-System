# MediCare – Hospital Appointment Management System

A full-stack hospital appointment management application built to connect patients, doctors, and administrators through an organized appointment scheduling platform.

## Overview

MediCare is a web-based hospital appointment management system developed using React.js, Node.js, Express.js, and MongoDB.

The application provides separate interfaces for patients, doctors, and administrators. Patients can explore doctors and manage appointments, doctors can view and manage their appointments, and administrators can create, update, and delete doctors and monitor application statistics.

## Screenshots

### 1. Authentication

**Login Page**

![Login Page](screenshots/01-login.png)

**Registration Page**

![Registration Page](screenshots/02-register.png)

### 2. Patient Dashboard

![Patient Dashboard](screenshots/03-patient-dashboard.png)

### 3. Doctor Listing

![Doctors Listing](screenshots/04-doctors-list.png)

### 4. Doctor Details and Appointment Booking

![Doctor Details and Appointment Booking](screenshots/05-doctor-details-and-booking.png)

### 5. My Appointments

![My Appointments](screenshots/06-my-appointments.png)

### 6. Doctor Dashboard

![Doctor Dashboard](screenshots/07-doctor-dashboard.png)

### 7. Admin Dashboard

![Admin Dashboard](screenshots/08-admin-dashboard.png)

### 8. Create Doctor

![Create Doctor](screenshots/09-create-doctor.png)

## Features

### Authentication and User Management
- User login and registration interfaces.
- Patient and administrator account access.
- User profile information and logout option.
- Role-based application interfaces.
- Passwords hashed with bcrypt and sessions secured with JWT.
- Self-registration always creates a patient account; doctor accounts are created only by administrators, and the first administrator is set up manually in the database.

### Patient Features
- Patient dashboard with account information.
- Browse available doctors.
- Search doctors by name or specialization.
- View doctor profiles, specialization, experience, and consultation fees.
- Check doctor availability.
- Select appointment dates and time slots.
- View and manage personal appointments.
- Cancel appointments (patients can only cancel their own appointments).

### Doctor Features
- Dedicated doctor dashboard.
- View appointment information.
- Access patient details associated with appointments.
- Manage appointment status.

### Admin Features
- Dedicated administrator dashboard.
- View total doctors, patients, and appointments.
- Monitor pending, confirmed, and cancelled appointments.
- Create doctor profiles together with their login accounts.
- Update doctor details (specialization, experience, fees, available days and time, photo) from the doctor details page.
- Delete doctors; their login account is removed and upcoming appointments are cancelled.
- Upload doctor photos to ImageKit (JPG, PNG, or WEBP, up to 2 MB).
- Access administrator profile information.

## Security

- Passwords are hashed with `bcryptjs` before being stored.
- The `role` field is never accepted from the registration request; new users are always patients.
- Admin-only routes are protected by JWT authentication and an admin middleware.
- Appointment cancellation checks that the appointment belongs to the logged-in user.
- Login and registration validate that inputs are strings to prevent NoSQL injection.
- Image uploads are admin-only, limited to image types, and limited in size.
- Secrets (database URI, JWT secret, ImageKit key) are kept in `.env` and are never committed.

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- React Router

### Backend
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- bcryptjs (password hashing)
- Multer (file upload handling)

### Database
- MongoDB
- Mongoose

### Media Storage
- ImageKit (doctor photos)

### Development Tools
- Git
- GitHub
- Visual Studio Code
- Postman
- npm

## Project Structure

```text
hospital-appointment-system/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/          (database and ImageKit setup)
│   ├── controllers/
│   ├── middleware/      (auth, admin, upload)
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
├── screenshots/
│   ├── 01-login.png
│   ├── 02-register.png
│   ├── 03-patient-dashboard.png
│   ├── 04-doctors-list.png
│   ├── 05-doctor-details-and-booking.png
│   ├── 06-my-appointments.png
│   ├── 07-doctor-dashboard.png
│   ├── 08-admin-dashboard.png
│   └── 09-create-doctor.png
│
├── .gitignore
└── README.md
```

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB or a MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Satyajit799/Hospital-Appointment-System.git

cd Hospital-Appointment-System
```

### 2. Backend Setup

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory.

Example configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

Replace the example values with your actual configuration. `IMAGEKIT_PRIVATE_KEY` is found in your ImageKit dashboard under Developer / API Keys.

Make sure `dotenv` is loaded at the very top of `server.js` (`require("dotenv").config();`) so the ImageKit client can read its key on startup.

Start the backend using the script defined in `server/package.json`. For example:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal and navigate to the client directory:

```bash
cd client
npm install
npm run dev
```

Vite will display the local development URL in your terminal.

### 4. Environment Configuration

Configure the frontend API base URL if your application requires one.

Make sure that:

- The MongoDB connection string is valid.
- The JWT secret is configured.
- The backend is running.
- The frontend API URL points to the correct backend.

**Security:** Never upload `.env` files, database credentials, JWT secrets, or private API keys to GitHub.

### 5. Creating the First Administrator

For security, administrators cannot be created through the registration form.

1. Register a normal account through the app.
2. In MongoDB (Atlas or Compass), open the `users` collection and change that user's `role` to `admin`.
3. Log out and log in again.

Doctors are then created by the administrator from the Create Doctor page.

## API Overview

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Public | Register a patient account |
| POST | `/api/auth/login` | Public | Log in and receive a JWT |
| GET | `/api/doctors` | Public | List doctors |
| GET | `/api/doctors/:id` | Public | Get doctor details |
| POST | `/api/doctors/create-with-user` | Admin | Create a doctor and login account |
| POST | `/api/doctors/upload-image` | Admin | Upload a doctor photo to ImageKit |
| PUT | `/api/doctors/:id` | Admin | Update a doctor |
| DELETE | `/api/doctors/:id` | Admin | Delete a doctor |
| POST | `/api/appointments` | Patient | Book an appointment |
| GET | `/api/appointments/my-appointments` | Patient | List own appointments |
| PUT | `/api/appointments/:id/cancel` | Patient | Cancel own appointment |

## Learning Outcomes

Working on this project helped me gain practical experience in:

- Full-stack web application development.
- Building reusable React components.
- Developing REST APIs using Express.js.
- Integrating MongoDB with Mongoose.
- Implementing authentication and authorization workflows.
- Managing application data and appointment workflows.
- Structuring frontend and backend applications.
- Debugging and integrating application features.
- Identifying and fixing security issues such as privilege escalation and missing ownership checks.
- Integrating a third-party media service (ImageKit) with secure file uploads.

## Future Improvements

Potential enhancements for future versions:

- Online payments for consultation fees using Razorpay.
- AI chatbot that asks about symptoms and suggests suitable doctors and available time slots.
- Email and SMS appointment notifications.
- Improved doctor availability management.
- Advanced appointment filtering.
- Patient medical history management.
- Enhanced appointment analytics.
- Deployment with production-ready infrastructure.

## Author

**Satyajit Mohanty**

MCA Student | Full-Stack MERN Developer

- GitHub: [Satyajit799](https://github.com/Satyajit799)

## License

This project is licensed under the MIT License.

Copyright (c) 2026 Satyajit Mohanty.
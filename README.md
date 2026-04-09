<div align="center">

# 🗳️ VoteSecure

### Production-Grade Secure Online Voting System

[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2-6DB33F?logo=spring-boot)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?logo=mysql&logoColor=white)](https://www.mysql.com)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker)](https://www.docker.com)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A full-stack, industry-ready online voting platform with JWT authentication, role-based access control, real-time analytics, and a modern responsive dashboard UI.

[Features](#-features) · [Tech Stack](#-tech-stack) · [Quick Start](#-quick-start) · [API Reference](#-api-reference) · [Screenshots](#-screenshots) · [Architecture](#-architecture)

</div>

---

## ✨ Features

| Category | Feature |
|----------|---------|
| 🔐 **Security** | JWT authentication, BCrypt hashing, role-based access (Admin/Voter) |
| 🗳️ **Voting** | One-vote-per-user enforcement via DB constraint + transactional logic |
| 📊 **Analytics** | Real-time bar/pie charts, leaderboard with progress bars, turnout stats |
| 🎨 **Modern UI** | Sidebar dashboard layout, dark/light mode, responsive (mobile/tablet/desktop) |
| 👤 **Admin Panel** | Full CRUD for candidates — create, edit, delete with modal forms |
| 🌱 **Seed Data** | Auto-populated admin, voters, and candidates on first startup |
| 🐳 **Docker** | One-command deployment with `docker-compose up` |

---

## 🛠 Tech Stack

### Backend
- **Java 17** + **Spring Boot 3.2**
- **Spring Security** with JWT (HS256)
- **Spring Data JPA** / Hibernate
- **MySQL 8.0** with optimized schema
- **Maven** build system

### Frontend
- **React 19** with Hooks
- **Vite** (fast dev/build tooling)
- **Tailwind CSS v4** + custom design system
- **Recharts** for data visualization
- **Framer Motion** for animations
- **React Hot Toast** for notifications
- **Axios** for API communication

### DevOps
- **Docker** multi-stage builds
- **Nginx** reverse proxy
- **Docker Compose** orchestration

---

## 🚀 Quick Start

### Prerequisites

| Tool | Version |
|------|---------|
| Java JDK | 17+ |
| Maven | 3.8+ |
| Node.js | 18+ |
| MySQL | 8.0+ |

### 1. Clone & Setup Database

```bash
git clone <repository-url>
cd VOTING
```

Create the MySQL database:
```sql
CREATE DATABASE voting_system;
```

### 2. Configure Backend

Edit `backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

### 3. Run Backend

```bash
cd backend
mvn spring-boot:run
```

The server starts on `http://localhost:8080`. On first run, it seeds default data:
```
✅ Created user: admin@gmail.com
✅ Created user: user1@gmail.com
✅ Created user: user2@gmail.com
✅ Candidates seeded: Rahul Sharma, Priya Singh, Amit Verma
```

### 4. Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### 5. Docker (All-in-One)

```bash
docker-compose up --build
```

Access the app at `http://localhost`.

---

## 👤 Default Accounts

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@gmail.com | admin123 |
| **Voter** | user1@gmail.com | password123 |
| **Voter** | user2@gmail.com | password123 |

---

## 📡 API Reference

### Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/api/auth/register` | Register a new voter | Public |
| `POST` | `/api/auth/login` | Login and get JWT token | Public |
| `GET` | `/api/auth/me` | Get current user profile | Bearer |

### Candidates

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/candidates` | List candidates (paginated, searchable) | Public |
| `GET` | `/api/candidates/{id}` | Get candidate by ID | Public |
| `POST` | `/api/candidates` | Create candidate | Admin |
| `PUT` | `/api/candidates/{id}` | Update candidate | Admin |
| `DELETE` | `/api/candidates/{id}` | Delete candidate | Admin |

### Voting & Results

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/api/vote` | Cast a vote | Bearer |
| `GET` | `/api/results` | Get election results | Public |
| `GET` | `/api/analytics/summary` | Get analytics summary | Public |

### Response Format

All API responses follow a consistent format:
```json
{
  "status": "success",
  "message": "Operation completed",
  "data": { }
}
```

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Frontend (React)                   │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌─────────┐ │
│  │  Login   │ │  Voting  │ │ Results  │ │  Admin  │ │
│  │  Register│ │  Page    │ │ Charts   │ │ CRUD    │ │
│  └──────────┘ └──────────┘ └──────────┘ └─────────┘ │
│          ↕ Axios + JWT Bearer Token                  │
├─────────────────────────────────────────────────────┤
│                 Backend (Spring Boot)                 │
│  ┌──────────────────────────────────────────────┐   │
│  │           Security Layer (JWT Filter)         │   │
│  ├──────────────────────────────────────────────┤   │
│  │  Controllers → Services → Repositories       │   │
│  │  (REST API)   (Business)  (Data Access)       │   │
│  ├──────────────────────────────────────────────┤   │
│  │          Global Exception Handler             │   │
│  └──────────────────────────────────────────────┘   │
│                        ↕ JPA                         │
├─────────────────────────────────────────────────────┤
│                   MySQL Database                     │
│  ┌──────────┐ ┌──────────────┐ ┌──────────┐         │
│  │  users   │ │  candidates  │ │  votes   │         │
│  │  (RBAC)  │ │  (vote count)│ │ (unique) │         │
│  └──────────┘ └──────────────┘ └──────────┘         │
└─────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
VOTING/
├── backend/                    # Spring Boot 3.2
│   ├── src/main/java/com/voting/
│   │   ├── config/             # DataSeeder
│   │   ├── controller/         # 4 REST controllers
│   │   ├── service/            # 4 service classes
│   │   ├── repository/         # 3 JPA repositories
│   │   ├── entity/             # User, Candidate, Vote, Role
│   │   ├── dto/                # 8 DTOs
│   │   ├── security/           # JWT + Spring Security
│   │   └── exception/          # Global error handling
│   └── Dockerfile
├── frontend/                   # React 19 + Vite
│   ├── src/
│   │   ├── components/         # Sidebar, ProtectedRoute, Spinner
│   │   ├── pages/              # 7 pages
│   │   ├── context/            # Auth + Theme providers
│   │   └── services/           # Axios API layer
│   ├── Dockerfile
│   └── nginx.conf
├── database/init.sql
├── docker-compose.yml
└── SUMMARY.md                  # Detailed file-by-file summary
```

---

## 🔒 Security Highlights

- **JWT Tokens**: HS256 signed, 24-hour expiration
- **Password Hashing**: BCrypt with strength factor 10
- **Duplicate Vote Prevention**: Unique DB constraint on `votes.user_id` + transactional service
- **Input Validation**: Bean Validation annotations (`@NotBlank`, `@Email`, `@Size`)
- **CORS Whitelist**: Configurable allowed origins
- **Stateless Sessions**: No server-side session storage

---

## 📱 Responsive Design

| Device | Behavior |
|--------|----------|
| **Desktop** (1024px+) | Fixed sidebar, 4-column stat grid, full table |
| **Tablet** (768px) | Sidebar collapses to drawer, 2-column grid |
| **Mobile** (375px) | Hamburger menu, stacked cards, touch-optimized |

---

## 📝 License

This project is built for educational and portfolio purposes.

---

<div align="center">

Built with ❤️ using **Spring Boot** & **React**

</div>

# 📋 Project Summary — VoteSecure Online Voting System

> Full-Stack Production-Grade Online Voting Platform  
> **Tech Stack**: Spring Boot 3.2 · React 19 · Vite · Tailwind CSS v4 · MySQL · JWT · Docker

---

## 📂 Project Structure

```
VOTING/
├── backend/                              # Spring Boot Application
│   ├── pom.xml                           # Maven dependencies
│   ├── Dockerfile                        # Multi-stage Docker build
│   └── src/main/
│       ├── resources/
│       │   └── application.properties    # DB, JWT, CORS config
│       └── java/com/voting/
│           ├── VotingSystemApplication.java
│           ├── config/
│           │   └── DataSeeder.java
│           ├── controller/
│           │   ├── AuthController.java
│           │   ├── CandidateController.java
│           │   ├── VoteController.java
│           │   └── AnalyticsController.java
│           ├── service/
│           │   ├── AuthService.java
│           │   ├── CandidateService.java
│           │   ├── VoteService.java
│           │   └── AnalyticsService.java
│           ├── repository/
│           │   ├── UserRepository.java
│           │   ├── CandidateRepository.java
│           │   └── VoteRepository.java
│           ├── entity/
│           │   ├── User.java
│           │   ├── Candidate.java
│           │   ├── Vote.java
│           │   └── Role.java
│           ├── dto/
│           │   ├── ApiResponse.java
│           │   ├── LoginRequest.java
│           │   ├── LoginResponse.java
│           │   ├── RegisterRequest.java
│           │   ├── UserDTO.java
│           │   ├── CandidateDTO.java
│           │   ├── VoteRequest.java
│           │   └── AnalyticsDTO.java
│           ├── security/
│           │   ├── SecurityConfig.java
│           │   ├── JwtTokenProvider.java
│           │   ├── JwtAuthenticationFilter.java
│           │   └── CustomUserDetailsService.java
│           └── exception/
│               ├── GlobalExceptionHandler.java
│               ├── ResourceNotFoundException.java
│               ├── DuplicateVoteException.java
│               └── UnauthorizedException.java
├── frontend/                             # React + Vite Application
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   ├── Dockerfile
│   ├── nginx.conf
│   └── src/
│       ├── main.jsx                      # React entry point
│       ├── App.jsx                       # Root with routing + layout
│       ├── App.css
│       ├── index.css                     # Full design system (800+ lines)
│       ├── components/
│       │   ├── Sidebar.jsx               # Fixed sidebar navigation
│       │   ├── ProtectedRoute.jsx        # Auth guard component
│       │   └── LoadingSpinner.jsx        # Reusable spinner
│       ├── context/
│       │   ├── AuthContext.jsx           # Auth state + JWT management
│       │   └── ThemeContext.jsx          # Dark/Light mode toggle
│       ├── pages/
│       │   ├── HomePage.jsx             # Landing with feature cards
│       │   ├── LoginPage.jsx            # Split-screen login
│       │   ├── RegisterPage.jsx         # Split-screen register
│       │   ├── VotingPage.jsx           # Candidate selection + vote
│       │   ├── ResultsPage.jsx          # Charts + leaderboard
│       │   ├── AdminDashboard.jsx       # CRUD + analytics
│       │   └── NotFoundPage.jsx         # 404 page
│       └── services/
│           └── api.js                   # Axios interceptors + API calls
├── database/
│   └── init.sql                         # Manual MySQL schema
├── docker-compose.yml                   # MySQL + Backend + Frontend
├── .env                                 # Environment variables
├── .gitignore
└── README.md
```

---

## 🔧 Backend File Details (33 Java Files)

### Configuration

| File | Purpose |
|------|---------|
| `application.properties` | MySQL connection, JWT secret/expiry, CORS origins, Hibernate config |
| `DataSeeder.java` | Seeds admin + 2 voters + 3 candidates on first startup using BCrypt |

### Entities (Data Models)

| File | Purpose |
|------|---------|
| `User.java` | `id`, `name`, `email`, `password` (BCrypt), `role` (ADMIN/VOTER), `hasVoted` flag |
| `Candidate.java` | `id`, `name`, `party`, `description`, `imageUrl`, `voteCount` (atomic counter) |
| `Vote.java` | `id`, `userId` (UNIQUE constraint), `candidateId`, `votedAt` timestamp |
| `Role.java` | Enum: `ADMIN`, `VOTER` |

### DTOs (Data Transfer Objects)

| File | Purpose |
|------|---------|
| `ApiResponse.java` | Standardized response: `{ status, message, data }` |
| `LoginRequest.java` | `email`, `password` |
| `LoginResponse.java` | `token`, `name`, `email`, `role` |
| `RegisterRequest.java` | `name`, `email`, `password` with validation annotations |
| `UserDTO.java` | Safe user representation (no password) |
| `CandidateDTO.java` | Candidate data for API responses |
| `VoteRequest.java` | `candidateId` |
| `AnalyticsDTO.java` | `totalVotes`, `totalCandidates`, `totalVoters`, `turnoutPercentage` |

### Controllers (REST API)

| File | Endpoints | Access |
|------|-----------|--------|
| `AuthController.java` | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me` | Public / Auth |
| `CandidateController.java` | `GET/POST/PUT/DELETE /api/candidates` | Public / Admin |
| `VoteController.java` | `POST /api/vote`, `GET /api/results` | Auth / Public |
| `AnalyticsController.java` | `GET /api/analytics/summary` | Public |

### Services (Business Logic)

| File | Key Responsibilities |
|------|---------------------|
| `AuthService.java` | Register (BCrypt hash), Login (authenticate + generate JWT) |
| `CandidateService.java` | CRUD operations with pagination, search, sorting |
| `VoteService.java` | Transactional vote casting — checks `hasVoted`, increments `voteCount`, marks user |
| `AnalyticsService.java` | Aggregated stats: total votes, turnout %, leaderboard |

### Security

| File | Purpose |
|------|---------|
| `SecurityConfig.java` | CORS, CSRF disabled, stateless sessions, endpoint-level role protection |
| `JwtTokenProvider.java` | HS256 token generation, validation, claim extraction |
| `JwtAuthenticationFilter.java` | `OncePerRequestFilter` — extracts JWT from `Authorization` header |
| `CustomUserDetailsService.java` | Loads user by email for Spring Security |

### Exception Handling

| File | Purpose |
|------|---------|
| `GlobalExceptionHandler.java` | `@RestControllerAdvice` — catches all exceptions, returns standardized `ApiResponse` |
| `ResourceNotFoundException.java` | 404 errors |
| `DuplicateVoteException.java` | 409 conflict when user tries to vote twice |
| `UnauthorizedException.java` | 401 errors |

---

## 🎨 Frontend File Details (14 JSX Files)

### Core

| File | Purpose |
|------|---------|
| `index.css` | Complete design system — CSS variables, card classes, grid layouts, responsive breakpoints, form styles, badge/modal/table utilities (800+ lines) |
| `App.jsx` | Root component — `app-shell` layout with sidebar + main-content; React Router; Toaster |
| `main.jsx` | ReactDOM entry point |

### Components

| File | Purpose |
|------|---------|
| `Sidebar.jsx` | Fixed left sidebar with navigation links, theme toggle, user info; collapses to hamburger drawer on mobile |
| `ProtectedRoute.jsx` | HOC — redirects to `/login` if unauthenticated; blocks non-admins from `adminOnly` routes |
| `LoadingSpinner.jsx` | Animated loading indicator with optional text |

### Context (State Management)

| File | Purpose |
|------|---------|
| `AuthContext.jsx` | React Context — manages JWT token, user object, `login()`, `logout()`, `register()`, auto-restore session from `localStorage` |
| `ThemeContext.jsx` | Dark/Light mode toggle with `localStorage` persistence |

### Pages

| File | Layout | Key Features |
|------|--------|-------------|
| `HomePage.jsx` | Centered content | Hero section, feature cards in auto-fill grid, CTA buttons |
| `LoginPage.jsx` | Split-screen (left brand panel + right form) | Email/password with icons, validation, password toggle |
| `RegisterPage.jsx` | Split-screen | Name, email, password, confirm password with validation |
| `VotingPage.jsx` | Card grid | Search bar, selectable candidate cards, bottom action bar, confirmation modal, "already voted" state |
| `ResultsPage.jsx` | Stats grid + card | 4 stat cards, bar/pie chart toggle (Recharts), leaderboard table with progress bars |
| `AdminDashboard.jsx` | Stats grid + table card | 4 stat cards, candidate table with search, CRUD modals (create/edit/delete) |
| `NotFoundPage.jsx` | Centered | Animated 404 with home link |

### Services

| File | Purpose |
|------|---------|
| `api.js` | Axios instance with JWT interceptor, `authAPI`, `candidateAPI`, `voteAPI`, `analyticsAPI` namespaces |

---

## 🔐 Security Architecture

```
[Client] → JWT in Authorization header → [JwtAuthenticationFilter]
                                            ↓
                                    [JwtTokenProvider.validate()]
                                            ↓
                                    [SecurityContext populated]
                                            ↓
                              [Role-based endpoint protection]
                              - /api/candidates (POST/PUT/DELETE) → ADMIN only
                              - /api/vote → Authenticated users only
                              - /api/results, /api/analytics → Public
```

**Key Security Features:**
- BCrypt password hashing (strength 10)
- HS256 JWT with 24hr expiration
- Unique DB constraint on `votes.user_id` (prevents double voting)
- Transactional vote service (atomic read-check-write)
- Input validation via `@Valid` annotations
- CORS whitelist configuration

---

## 📊 API Reference

| Method | Endpoint | Body | Response | Auth |
|--------|----------|------|----------|------|
| `POST` | `/api/auth/register` | `{ name, email, password }` | `{ status, message }` | Public |
| `POST` | `/api/auth/login` | `{ email, password }` | `{ status, data: { token, name, role } }` | Public |
| `GET` | `/api/auth/me` | — | `{ status, data: { id, name, email, role } }` | Bearer |
| `GET` | `/api/candidates?search=&page=0&size=10` | — | Paginated list | Public |
| `POST` | `/api/candidates` | `{ name, party, description }` | Created candidate | Admin |
| `PUT` | `/api/candidates/{id}` | `{ name, party, description }` | Updated candidate | Admin |
| `DELETE` | `/api/candidates/{id}` | — | Success message | Admin |
| `POST` | `/api/vote` | `{ candidateId }` | `{ status, message }` | Bearer |
| `GET` | `/api/results` | — | Sorted candidate list | Public |
| `GET` | `/api/analytics/summary` | — | `{ totalVotes, totalCandidates, turnoutPercentage }` | Public |

---

## 🗃️ Seed Data (Auto-loaded on First Startup)

| Type | Name | Email | Password | Role |
|------|------|-------|----------|------|
| Admin | Admin | admin@gmail.com | admin123 | ADMIN |
| Voter | User One | user1@gmail.com | password123 | VOTER |
| Voter | User Two | user2@gmail.com | password123 | VOTER |
| Candidate | Rahul Sharma | — | — | Party A |
| Candidate | Priya Singh | — | — | Party B |
| Candidate | Amit Verma | — | — | Party C |

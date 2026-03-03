# Smart Banking Queue System

A comprehensive queue management system for banking services with real-time tracking and intelligent scheduling.

## Project Structure

```
Smart-Banking-Queue-System/
├── backend/          # Spring Boot backend API
└── frontend/         # Next.js frontend application
```

## Tech Stack

### Backend
- **Spring Boot 3.2.3** - Java framework
- **Spring Security** - Authentication & authorization
- **JWT** - Token-based authentication
- **Spring Data JPA** - Database ORM
- **PostgreSQL** - Relational database
- **Lombok** - Reduce boilerplate code

### Frontend
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Axios** - HTTP client

## Getting Started

### Prerequisites
- JDK 17+
- Node.js 18+
- PostgreSQL 14+
- Maven 3.6+

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create PostgreSQL database:
```sql
CREATE DATABASE smart_banking_queue;
```

3. Update `application.yml` with your database credentials

4. Run the backend:
```bash
mvn spring-boot:run
```

Backend will run on `http://localhost:8080/api`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file with:
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

4. Run the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## Features (Planned)

- User authentication (Customer, Staff, Admin)
- Real-time queue management
- Service type selection
- Estimated wait time calculation
- Priority queue handling
- Staff dashboard for serving customers
- Admin panel for system management
- Analytics and reporting
- Notifications system

## Development Timeline

- **Day 1-2:** Project setup ✅
- **Day 3-4:** Database design & models
- **Day 5-6:** Authentication system
- **Day 7-8:** Queue management API
- **Day 9-10:** Customer interface
- **Day 11-12:** Staff dashboard
- **Day 13-14:** Admin panel & testing

## License

Private project for educational/commercial purposes.

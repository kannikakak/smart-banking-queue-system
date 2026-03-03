# Smart Banking Queue System - Backend

## Tech Stack
- Spring Boot 3.2.3
- Java 17
- Spring Security with JWT
- Spring Data JPA
- PostgreSQL
- Lombok

## Getting Started

### Prerequisites
- JDK 17 or higher
- Maven 3.6+
- PostgreSQL 14+

### Database Setup
1. Create a PostgreSQL database:
```sql
CREATE DATABASE smart_banking_queue;
```

2. Update database credentials in `src/main/resources/application.yml`

### Running the Application
```bash
mvn spring-boot:run
```

The API will be available at `http://localhost:8080/api`

## Project Structure
```
src/main/java/com/smartbanking/queue/
├── config/          # Configuration classes
├── controller/      # REST controllers
├── dto/             # Data Transfer Objects
├── entity/          # JPA entities
├── repository/      # Data repositories
├── service/         # Business logic
├── security/        # Security & JWT
└── exception/       # Custom exceptions
```

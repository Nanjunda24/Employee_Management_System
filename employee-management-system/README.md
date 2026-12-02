# Employee Management System

A full-stack app to manage employee records.

**Stack:** Java 17 · Spring Boot 3 · Spring Data JPA · MySQL · React 18 (Vite)

## Features
- Create, view, update and delete employees (REST API + React UI)
- Live search by name, email or department
- Form validation on both client and server, duplicate-email protection
- Clean layered architecture: controller → service → repository
- Polished UI: dashboard stats, avatars, modals, toasts, loading skeletons, dark mode, responsive layout

## Project structure
```
employee-management-system/
├── backend/    Spring Boot API (port 8080)
└── frontend/   React app (port 5173)
```

## Run it

### 1. Database
Install MySQL and make sure it is running. The database `ems_db` is created automatically.
Update the credentials in `backend/src/main/resources/application.properties` if yours differ from `root` / `root`.

### 2. Backend
```bash
cd backend
mvn spring-boot:run
```
API base URL: `http://localhost:8080/api/v1/employees`

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

## REST API
| Method | Endpoint                    | Description                          |
|--------|-----------------------------|--------------------------------------|
| GET    | `/api/v1/employees`         | List all (optional `?q=` search)     |
| GET    | `/api/v1/employees/{id}`    | Get one employee                     |
| POST   | `/api/v1/employees`         | Create an employee                   |
| PUT    | `/api/v1/employees/{id}`    | Update an employee                   |
| DELETE | `/api/v1/employees/{id}`    | Delete an employee                   |

Sample body:
```json
{
  "firstName": "Asha",
  "lastName": "Rao",
  "email": "asha.rao@company.com",
  "department": "Engineering",
  "jobTitle": "Software Engineer",
  "salary": 900000
}
```

## Tests
```bash
cd backend
mvn test
```

## Git
```bash
git init
git add .
git commit -m "Initial commit: Employee Management System"
```

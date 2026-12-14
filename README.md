# Movie ticket booking

The application has a React/Vite frontend and a Spring Boot API backed by MySQL.

## Requirements

- Java 17
- Node.js and npm
- MySQL

Create the database once in MySQL:

```sql
CREATE DATABASE movie_ticket_hackathon;
```

## Start the backend

From the repository root in PowerShell:

```powershell
$env:DB_PASSWORD = "your-mysql-password"
cd backend\movieticket
.\mvnw.cmd spring-boot:run
```

The API starts on `http://localhost:8081`. Hibernate updates the schema. If the
movie table is empty, the backend adds a small demo catalog and showtimes; set
`$env:DEMO_DATA_ENABLED = "false"` to disable this for a real deployment.

## Start the frontend

In another PowerShell window, from the repository root:

```powershell
cd frontend
npm install
npm run dev
```

Open the Vite URL printed in the terminal (usually `http://localhost:5173`).
Vite forwards `/api` requests to the backend on port `8081`.

The frontend uses these endpoints:

- `POST /api/users/register` and `POST /api/users/login`
- `GET /api/movies` and `GET /api/shows`
- `POST /api/bookings?userId=...&showId=...&tickets=...`
- `GET /api/bookings?userId=...`

The demo login flow stores the returned user identifier in browser storage.
This backend does not issue authentication tokens and is intended for local
development, not deployment as-is to an untrusted public network.

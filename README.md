# Weight Loss Tracker

A web application that allows users to track their weight, monitor progress toward their weight goals, and visualize changes over time.

## Features

- User registration and login
- Secure authentication using JWT
- User and admin roles
- Log and manage weight entries
- Record and manage workouts
- View weight progress over time through charts
- Admin endpoint for API usage statistics

## Technologies

**Backend**
- Python
- FastAPI
- MySQL
- MySQL Connector
- JWT Authentication

**Frontend**
- React
- JavaScript

**Development & Deployment**
- Docker
- Docker Compose
- GitHub

## Project Structure

```text
Weightloss-application/
├── docker-compose.yml
├── server/
│   ├── src/
│   │   ├── main.py
│   │   └── database.py
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── database/
│   │   └── database.sql
│   ├── tests/
│   ├── requirements.txt
│   ├── .env.example
│   └── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.10 or later
- Docker Desktop
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Weightloss-application
```

### 2. Configure Environment Variables

Create a `.env` file inside the `server` directory using `.env.example` as a template.

```env
DB_HOST=127.0.0.1
DB_PORT=3307
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=weightloss
SESSION_SECRET_KEY=your_generated_secret_key
```

Replace `your_password` with your MySQL password.

### 3. Start the MySQL Database

From the project root, run:
openssl rand -hex 32

Add the key to the env, then run 

```bash
docker compose up -d
```

Docker Compose starts the MySQL container and initializes the database using `server/database/database.sql` when the database volume is first created.

### 4. Set Up the Backend

Navigate to the server directory:

```bash
cd server
```

Create and activate a Python virtual environment:

```bash
python3 -m venv venv
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 5. Run the FastAPI Server

From the `server` directory:

```bash
uvicorn src.main:app --reload
```

The API will be available at:

- API: http://127.0.0.1:8000
- API Documentation: http://127.0.0.1:8000/docs

## Database

The application uses MySQL running inside a Docker container.

| Setting | Value |
|---|---|
| Database | weightloss |
| Container | weightloss-mysql |
| Host port | 3307 |
| Container port | 3306 |

The database currently contains the following tables:

- `users` – User accounts and roles
- `workouts` – Workout records
- `weight_entries` – Weight tracking records

## Development

To stop the MySQL container:

```bash
docker compose down
```

To start it again:

```bash
docker compose up -d
```

Database information is stored in a Docker volume so it persists when the container is stopped.

## Author
Ameera Syed
Developed as a microservices final project.

## Created users
test@example.com Test2026
loadtest@example.com load2026
admin@example.com admin123
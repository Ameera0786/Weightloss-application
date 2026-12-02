# Weight Loss Tracker

A web application that allows users to track their weight, monitor progress toward their weight goals, and record workouts. The application provides visualizations of weight and workout progress through an interactive dashboard.

This project was developed for a Microservices Final Project to demonstrate REST API development, authentication, access control, containerization, API usage monitoring, cloud deployment, and load testing.

## Live Application

The application is deployed on Google Cloud.

- **Frontend:** https://weightloss-frontend-795072539135.us-central1.run.app
- **Backend API:** https://weightloss-backend-795072539135.us-central1.run.app
- **Interactive API Documentation:** https://weightloss-backend-795072539135.us-central1.run.app/docs

## Features

### User Features
- User registration and login
- Secure session-based authentication
- Password hashing
- User and admin roles
- Log, edit, and delete weight entries
- Record, edit, and delete workouts
- View weight progress through charts
- View daily exercise minutes
- View total exercise minutes by workout type
- View workout history

### Administrative Features
- Dedicated admin dashboard
- View total API requests
- View API errors
- View endpoint usage statistics
- Monitor average endpoint response times
- Restrict analytics access to administrators

### Performance Testing
- Load testing using Locust
- Simulate multiple concurrent users
- Measure API response latency
- Monitor request throughput and failures

## Technologies

**Backend**
- Python
- FastAPI
- MySQL
- MySQL Connector
- SessionMiddleware
- Password hashing with Argon2

**Frontend**
- React
- JavaScript
- Vite
- CSS

**Development and Deployment**
- Docker
- Docker Compose
- Git
- GitHub
- Locust
- Google Cloud Run
- Google Cloud SQL
- Google Cloud Secret Manager
- Google Cloud Build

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
│   ├── usage_middleware.py
│   ├── locustfile.py
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── .env.example
│   └── .gitignore
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── api.js
│   │   └── index.css
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── .dockerignore
│   ├── index.html
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.10 or later
- Node.js and npm
- Docker Desktop
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Weightloss-application
```

### 2. Configure Environment Variables

Create a `.env` file inside the `server` directory using `.env.example` as a template.

```bash
cp server/.env.example server/.env
```

Configure the following variables:

```env
DB_HOST=127.0.0.1
DB_PORT=3307
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=weightloss
SESSION_SECRET_KEY=your_generated_secret_key
```

Generate a secure session secret key:

```bash
openssl rand -hex 32
```

Copy the generated value into `SESSION_SECRET_KEY` in your `.env` file.

**Important:** Never commit your `.env` file or publish database passwords, session keys, or account credentials.

### 3. Start the MySQL Database

From the project root, run:

```bash
docker compose --env-file server/.env up -d
```

Docker Compose starts the MySQL container.

The database is initialized using `server/database/database.sql` when the database volume is first created.

The database uses a persistent Docker volume, so stopping the container does not automatically delete stored records.

### 4. Set Up the Backend

Open a terminal and navigate to the server directory:

```bash
cd server
```

Create a Python virtual environment:

```bash
python3 -m venv venv
```

Activate the virtual environment:

```bash
source venv/bin/activate
```

Install the backend dependencies:

```bash
pip install -r requirements.txt
```

### 5. Start the Backend

From the `server` directory, run:

```bash
uvicorn src.main:app --reload
```

The backend API will be available at:

- API: http://localhost:8000
- Interactive API documentation: http://localhost:8000/docs

### 6. Set Up the Frontend

Open another terminal and navigate to the client directory:

```bash
cd client
```

Install the frontend dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev -- --port 5174
```

Open the application in your browser:

http://localhost:5174

## API Documentation

The backend provides REST API endpoints for authentication, weight tracking, workout management, and administrative analytics.

### Authentication Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Log in |
| GET | `/auth/me` | Retrieve current user information |
| POST | `/auth/logout` | Log out |

### Weight Tracking Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/weight/` | Retrieve the current user's weight entries |
| POST | `/weight/` | Create a weight entry |
| PUT | `/weight/{entry_id}` | Update a weight entry |
| DELETE | `/weight/{entry_id}` | Delete a weight entry |

### Workout Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/workouts/` | Retrieve the current user's workouts |
| POST | `/workouts/` | Create a workout |
| PUT | `/workouts/{workout_id}` | Update a workout |
| DELETE | `/workouts/{workout_id}` | Delete a workout |

### Administrative Analytics Endpoint

| Method | Endpoint | Description |
|---|---|---|
| GET | `/analytics/usage-stats` | Retrieve API usage statistics |

The administrative analytics endpoint is restricted to users with the admin role.

### API Access Controls

The application uses session-based authentication to protect API endpoints.

- Users must log in to access protected endpoints.
- Each user can only access their own weight entries and workout records.
- Administrators have access to the administrative analytics endpoint.
- Regular users are denied access to administrative statistics.

## Database

The application uses MySQL running inside a Docker container during local development. The production database is hosted using Google Cloud SQL.

| Setting | Local Development | Production |
|---|---|---|
| Database | MySQL | Google Cloud SQL for MySQL |
| Database name | `weightloss` | `weightloss` |
| Container | `weightloss-mysql` | Managed cloud instance |
| Host port | `3307` | Not publicly exposed |

### Database Tables

| Table | Description |
|---|---|
| `users` | User accounts, password hashes, and roles |
| `weight_entries` | User weight records |
| `workouts` | User workout records |
| `endpoint_usage` | API endpoint usage statistics |

### API Usage Tracking

The application uses FastAPI middleware to monitor API requests.

For each request, the middleware records:
- Endpoint path
- HTTP method
- Response status code
- Response time in milliseconds
- Request timestamp

The analytics service aggregates this information and makes it available through the administrative analytics endpoint.

## Load Testing with Locust

Locust is used to evaluate application performance under different levels of concurrent user activity.

### 1. Install Locust

Activate the backend virtual environment and run:

```bash
pip install locust
```

### 2. Configure Test Account Credentials

Create a dedicated test account in the application.

Set the account credentials as environment variables in your terminal:

```bash
export LOCUST_EMAIL="your-test-account@email.com"
export LOCUST_PASSWORD="your-test-password"
```

These variables allow Locust to authenticate simulated users without hardcoding credentials in the test file.

### 3. Start Locust

From the `server` directory, run:

```bash
locust -f locustfile.py --host http://localhost:8000
```

For cloud testing, replace the local URL with the deployed backend URL:

```bash
locust -f locustfile.py --host https://weightloss-backend-795072539135.us-central1.run.app
```

### 4. Access the Locust Interface

Open the following address:

http://localhost:8089

Configure the number of simulated users and the spawn rate.

### 5. Testing Scenarios

The application can be tested with the following concurrent user counts:

| Test | Concurrent Users | Spawn Rate | Duration |
|---|---:|---:|---:|
| 1 | 10 | 2 users/sec | 2 minutes |
| 2 | 25 | 5 users/sec | 2 minutes |
| 3 | 50 | 5 users/sec | 2 minutes |
| 4 | 100 | 10 users/sec | 2 minutes |

Each test measures how the application performs as the number of concurrent users increases.

### 6. Performance Measurements

The following metrics are collected:

- Total number of requests
- Average response time
- Median response time
- 95th percentile response time
- Requests per second
- Number of failed requests

Locust provides downloadable CSV reports that can be used to analyze performance and create graphs for the final project report.

## Development

### Starting the Database

```bash
docker compose --env-file server/.env up -d
```

### Stopping the Database

```bash
docker compose down
```

The database information is stored in a Docker volume and persists when the container is stopped.

To remove the database volume as well, Docker requires an additional `-v` option. This permanently deletes the stored database data, so use it carefully.

## Deployment

The application is deployed on Google Cloud using separate services for the frontend and backend.

### Cloud Architecture

| Component | Google Cloud Service | Description |
|---|---|---|
| Frontend | Cloud Run | Hosts the React production build served through Nginx |
| Backend | Cloud Run | Hosts the FastAPI REST API |
| Database | Cloud SQL | Hosts the production MySQL database |
| Credentials | Secret Manager | Stores database passwords and session secrets |
| Container builds | Cloud Build | Builds container images during source deployments |

### Deployment Configuration

The frontend and backend are deployed as independent Cloud Run services.

The frontend is built using a multi-stage Dockerfile. Vite generates the production build, and Nginx serves the resulting static files on port 8080.

The backend runs FastAPI using Uvicorn and connects to the Cloud SQL database through a Cloud SQL Unix socket.

Production configuration includes:
- Cloud SQL connection for database access
- Secret Manager for sensitive environment variables
- Secure session cookies over HTTPS
- CORS configuration to allow communication between the frontend and backend
- Separate frontend and backend Cloud Run services

### Production URLs

- Frontend: https://weightloss-frontend-795072539135.us-central1.run.app
- Backend: https://weightloss-backend-795072539135.us-central1.run.app

## Example Use Cases

**Use Case 1: Tracking Weight**

1. A user registers and logs in.
2. The user enters their current weight.
3. The application saves the entry.
4. The dashboard displays weight history and progress through charts.

**Use Case 2: Logging a Workout**

1. A user logs into the application.
2. The user records a workout and its duration.
3. The application saves the workout.
4. The workout dashboard displays daily exercise minutes and totals by workout type.

**Use Case 3: Viewing Administrative Analytics**

1. An administrator logs into the application.
2. The administrator accesses the analytics dashboard.
3. The dashboard displays API request counts, errors, and response times.
4. The administrator can monitor endpoint usage.

## Author

Ameera Syed
Developed as a Microservices Final Project.
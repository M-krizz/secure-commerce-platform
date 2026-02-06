# 🛒 Parama Shopping

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15.0-black?style=for-the-badge&logo=next.js)
![Flask](https://img.shields.io/badge/Flask-3.1-green?style=for-the-badge&logo=flask)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue?style=for-the-badge&logo=postgresql)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)

**A modern, secure e-commerce platform with role-based access control**

[Features](#-features) • [Quick Start](#-quick-start) • [Docker Deployment](#-docker-deployment) • [API Docs](#-api-documentation)

</div>

---

## 📋 Overview

Parama Shopping is a full-stack e-commerce web application featuring:
- **Role-based access control** (USER, SELLER, ADMIN)
- **OTP-based authentication** with email verification
- **Security features**: encryption, hashing, digital signatures, and activity logging
- **Dark/Light theme** support
- Customer shopping flows, seller product management, and admin controls

---

## ✨ Features

### 🛍️ Customer Features
- Browse products without login
- Add to cart and place orders
- Secure checkout with delivery details
- Order history and tracking
- Profile management

### 🏪 Seller Features
- Seller registration (admin approval required)
- Product management (CRUD)
- Seller dashboard with order views
- Shop profile management

### 👨‍💼 Admin Features
- User management and access control
- Seller approval/rejection
- System activity logs
- Platform oversight

### 🔐 Security Features
| Feature | Implementation |
|---------|---------------|
| Password Hashing | bcrypt/werkzeug |
| Multi-Factor Auth | OTP via email |
| Data Encryption | Fernet (AES-128) |
| Order Integrity | Digital Signatures |
| Transaction IDs | Base64 Encoding |
| Key Management | Environment Variables |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Next.js 15 (App Router), React 18, Tailwind CSS, Axios |
| **Backend** | Flask 3.1, SQLAlchemy, Flask-JWT-Extended, Flask-Mail |
| **Database** | PostgreSQL 15 |
| **Containerization** | Docker, Docker Compose |

---

## 📁 Project Structure

```
parama_shopping/
├── backend/
│   ├── auth/           # Authentication & OTP
│   ├── products/       # Product management
│   ├── orders/         # Order processing
│   ├── users/          # User management
│   ├── admin/          # Admin controls
│   ├── security/       # Encryption, hashing, signatures
│   ├── logs/           # Activity logging
│   ├── database/       # Models & migrations
│   ├── middleware/     # Auth & rate limiting
│   ├── app.py          # Flask application
│   └── requirements.txt
├── frontend/
│   ├── app/            # Next.js pages
│   ├── components/     # React components
│   ├── lib/            # Axios config
│   └── utils/          # Helper functions
├── docker-compose.yml
└── docs/
```

---

## 🚀 Quick Start

### Prerequisites

- **Docker** & **Docker Compose** (recommended)
- Or manually: Python 3.11+, Node.js 18+, PostgreSQL 15+

---

## 🐳 Docker Deployment

### Option 1: Full Docker Setup (Recommended)

#### Step 1: Create Docker Compose File

Create `docker-compose.yml` in the project root:

```yaml
version: '3.9'

services:
  # PostgreSQL Database
  db:
    image: postgres:15-alpine
    container_name: parama_shopping_db
    restart: unless-stopped
    environment:
      POSTGRES_DB: shopping_app
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: MohanSQL
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5

  # Flask Backend
  backend:
    build:
      context: ./parama_shopping/backend
      dockerfile: Dockerfile
    container_name: parama_backend
    restart: unless-stopped
    environment:
      DATABASE_URL: postgresql://postgres:MohanSQL@db:5432/shopping_app
      SECRET_KEY: ${SECRET_KEY:-your-secret-key}
      JWT_SECRET_KEY: ${JWT_SECRET_KEY:-your-jwt-secret}
      ENCRYPTION_KEY: ${ENCRYPTION_KEY:-your-encryption-key}
      OTP_BYPASS: "false"
      MAIL_SERVER: smtp.gmail.com
      MAIL_PORT: 587
      MAIL_USE_TLS: "True"
      MAIL_USERNAME: ${MAIL_USERNAME}
      MAIL_PASSWORD: ${MAIL_PASSWORD}
      MAIL_DEFAULT_SENDER: ${MAIL_USERNAME}
    ports:
      - "5000:5000"
    depends_on:
      db:
        condition: service_healthy

  # Next.js Frontend
  frontend:
    build:
      context: ./parama_shopping/frontend
      dockerfile: Dockerfile
    container_name: parama_frontend
    restart: unless-stopped
    environment:
      NEXT_PUBLIC_API_URL: http://localhost:5000
    ports:
      - "3000:3000"
    depends_on:
      - backend

volumes:
  pgdata:
```

#### Step 2: Create Backend Dockerfile

Create `parama_shopping/backend/Dockerfile`:

```dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install dependencies
RUN apt-get update && apt-get install -y \
    libpq-dev gcc \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 5000

CMD ["gunicorn", "--bind", "0.0.0.0:5000", "app:create_app()"]
```

#### Step 3: Create Frontend Dockerfile

Create `parama_shopping/frontend/Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

#### Step 4: Deploy

```bash
# Start all services
docker compose up -d

# View logs
docker compose logs -f

# Stop all services
docker compose down
```

---

### Option 2: Database Only (Development)

Run only PostgreSQL in Docker, run backend/frontend locally:

```bash
# Start PostgreSQL container
docker run -d \
  --name parama_shopping_db \
  -e POSTGRES_DB=shopping_app \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=MohanSQL \
  -p 5432:5432 \
  -v pgdata:/var/lib/postgresql/data \
  postgres:15-alpine

# Verify container is running
docker ps

# Check database connection
docker exec parama_shopping_db psql -U postgres -d shopping_app -c "\dt"
```

---

## 💻 Local Development Setup

### Step 1: Start Database

```bash
# Using Docker (recommended)
docker run -d \
  --name parama_shopping_db \
  -e POSTGRES_DB=shopping_app \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=MohanSQL \
  -p 5432:5432 \
  postgres:15-alpine
```

### Step 2: Initialize Database Tables

```bash
# Create all required tables
docker exec parama_shopping_db psql -U postgres -d shopping_app -c "
CREATE TABLE IF NOT EXISTS roles (
  role_id SERIAL PRIMARY KEY,
  role_name VARCHAR(50) UNIQUE
);

CREATE TABLE IF NOT EXISTS users (
  user_id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(120) UNIQUE,
  password_hash TEXT,
  role_id INTEGER REFERENCES roles(role_id),
  status VARCHAR(20) DEFAULT 'ACTIVE',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS seller_profiles (
  seller_profile_id SERIAL PRIMARY KEY,
  user_id INTEGER UNIQUE REFERENCES users(user_id) ON DELETE CASCADE,
  shop_name VARCHAR(150),
  phone VARCHAR(30),
  address VARCHAR(255),
  category VARCHAR(80),
  status VARCHAR(20) DEFAULT 'PENDING',
  approved_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS otp_verification (
  otp_id SERIAL PRIMARY KEY,
  user_id INTEGER,
  otp_code VARCHAR(6),
  expiry_time TIMESTAMP,
  is_verified BOOLEAN DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS products (
  product_id SERIAL PRIMARY KEY,
  seller_id INTEGER,
  product_name VARCHAR(150),
  description TEXT,
  category VARCHAR(80),
  price FLOAT,
  stock INTEGER
);

CREATE TABLE IF NOT EXISTS orders (
  order_id SERIAL PRIMARY KEY,
  user_id INTEGER,
  encrypted_data TEXT,
  order_signature TEXT,
  transaction_id TEXT,
  delivery_name VARCHAR(120),
  delivery_phone VARCHAR(30),
  delivery_address_line1 VARCHAR(255),
  delivery_address_line2 VARCHAR(255),
  delivery_city VARCHAR(80),
  delivery_state VARCHAR(80),
  delivery_postal_code VARCHAR(20),
  delivery_country VARCHAR(80),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS logs (
  log_id SERIAL PRIMARY KEY,
  user_id INTEGER,
  action TEXT,
  ip_address VARCHAR(50),
  timestamp TIMESTAMP
);

-- Seed roles
INSERT INTO roles (role_id, role_name) VALUES 
  (1, 'USER'), (2, 'ADMIN'), (3, 'SELLER')
ON CONFLICT (role_id) DO NOTHING;
"
```

### Step 3: Configure Backend

Create `parama_shopping/backend/.env`:

```env
DATABASE_URL=postgresql://postgres:MohanSQL@localhost:5432/shopping_app
SECRET_KEY=your-secret-key-here
JWT_SECRET_KEY=your-jwt-secret-here
ENCRYPTION_KEY=your-fernet-key-here

# Email configuration
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USE_TLS=True
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
MAIL_DEFAULT_SENDER=your-email@gmail.com

# Development: bypass OTP verification
OTP_BYPASS=true
```

### Step 4: Run Backend

```bash
cd parama_shopping/backend

# Create virtual environment
python -m venv .venv

# Activate (Windows)
.\.venv\Scripts\activate

# Activate (Linux/Mac)
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run server
python app.py
```

### Step 5: Run Frontend

```bash
cd parama_shopping/frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

### Step 6: Access Application

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:5000 |

---

## 🔧 Environment Variables

### Backend

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | ✅ |
| `SECRET_KEY` | Flask secret key | ✅ |
| `JWT_SECRET_KEY` | JWT signing key | ✅ |
| `ENCRYPTION_KEY` | Fernet encryption key | ✅ |
| `MAIL_SERVER` | SMTP server | ✅ |
| `MAIL_PORT` | SMTP port (587) | ✅ |
| `MAIL_USERNAME` | Email address | ✅ |
| `MAIL_PASSWORD` | Email app password | ✅ |
| `OTP_BYPASS` | Skip OTP in dev (`true`/`false`) | ❌ |

### Frontend

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | ✅ |

---

## 🔑 Generate Security Keys

```bash
# Generate Fernet encryption key
python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"

# Generate random secret key
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

---

## 📚 API Documentation

Full API documentation available at: [docs/api_documentation.md](docs/api_documentation.md)

### Quick Reference

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/auth/register` | POST | Register new user |
| `/auth/login` | POST | User login |
| `/auth/verify-otp` | POST | Verify OTP |
| `/product/all` | GET | List all products |
| `/product/add` | POST | Add product (seller) |
| `/order/place` | POST | Place order |
| `/admin/users` | GET | List users (admin) |

---

## 🐛 Troubleshooting

### Database Connection Issues

```bash
# Check if PostgreSQL container is running
docker ps

# View container logs
docker logs parama_shopping_db

# Test database connection
docker exec parama_shopping_db psql -U postgres -d shopping_app -c "SELECT 1"
```

### Port Already in Use

```bash
# Check what's using port 5432
netstat -ano | findstr :5432

# Use different port
docker run -p 5433:5432 ...
# Update DATABASE_URL to use port 5433
```

### Reset Database

```bash
# Stop and remove container
docker stop parama_shopping_db
docker rm parama_shopping_db

# Remove volume (WARNING: deletes all data)
docker volume rm pgdata

# Recreate
docker compose up -d db
```

---


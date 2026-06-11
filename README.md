# CRUD App - Full Stack

A full-stack CRUD application with React TypeScript, Laravel, and dual database support (MySQL online / SQLite offline).

## Features

- **Online Mode**: Uses MySQL database
- **Offline Mode**: Uses SQLite database (no server required)
- **Mode Selector**: Notification popup to choose online/offline when running locally
- **Full CRUD**: Create, Read, Update, Delete items

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS
- **Backend**: Laravel 10 + PHP 8.1+
- **Database**: MySQL 8.x (online) / SQLite 3.x (offline)

## Prerequisites

- PHP 8.1 or higher
- Composer
- Node.js 18 or higher
- npm or yarn
- MySQL (for online mode only)

## Installation

### 1. Backend Setup

```bash
cd backend

# Install dependencies
composer install

# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Run migrations (SQLite - offline mode)
php artisan migrate

# Start the server
php artisan serve
```

Backend runs at: `http://localhost:8000`

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend runs at: `http://localhost:5173`

### 3. MySQL Setup (Online Mode Only)

If you want to use online mode with MySQL:

1. Install MySQL 8.x
2. Create the database:
   ```sql
   CREATE DATABASE crud_app;
   ```
3. Update `.env` in backend folder:
   ```
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=crud_app
   DB_USERNAME=root
   DB_PASSWORD=your_password
   ```
4. Run migrations: `php artisan migrate`

## Usage

1. Open the app in your browser
2. A notification will appear asking "Online or Offline?"
3. Choose your mode:
   - **Online**: Connects to MySQL database
   - **Offline**: Uses SQLite database (no internet required)
4. Perform CRUD operations on items

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/items | List all items |
| POST | /api/items | Create item |
| GET | /api/items/{id} | Get single item |
| PUT | /api/items/{id} | Update item |
| DELETE | /api/items/{id} | Delete item |
| GET | /api/mode | Get current mode |
| POST | /api/mode | Set online/offline mode |

## Project Structure

```
crud/
├── backend/           # Laravel API
│   ├── app/
│   │   ├── Http/Controllers/
│   │   ├── Models/
│   │   └── Middleware/
│   ├── database/
│   └── routes/
├── frontend/          # React TypeScript
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── context/
│   └── package.json
└── README.md
```

## License

MIT

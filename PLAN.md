# Full Stack CRUD Application Plan ✅ COMPLETED

## Project Overview
A full-stack CRUD application with:
- **Frontend**: React + TypeScript
- **Backend**: Laravel (PHP)
- **Database**: MySQL (online) / SQLite (offline)
- **Smart switching**: Notification popup to choose online/offline mode when running locally

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (React + TS)                │
│  ┌─────────────────────────────────────────────────┐   │
│  │  - Online/Offline Mode Selector (Notification)  │   │
│  │  - CRUD Operations UI                           │   │
│  │  - API Service Layer (Axios)                    │   │
│  │  - Local State Management (Context/Redux)       │   │
│  └─────────────────────────────────────────────────┘   │
└───────────────────────┬─────────────────────────────────┘
                        │ HTTP / REST API
                        ▼
┌─────────────────────────────────────────────────────────┐
│                   BACKEND (Laravel)                     │
│  ┌─────────────────────────────────────────────────┐   │
│  │  - API Controllers (CRUD)                       │   │
│  │  - Database Switcher (MySQL ↔ SQLite)           │   │
│  │  - Middleware for mode detection                │   │
│  │  - Eloquent ORM (works with both)               │   │
│  └─────────────────────────────────────────────────┘   │
└───────────────────────┬─────────────────────────────────┘
                        │
                        ▼
        ┌───────────────┴───────────────┐
        │                               │
        ▼                               ▼
┌───────────────┐             ┌───────────────┐
│    MySQL       │             │   SQLite       │
│  (Online)      │             │  (Offline)     │
└───────────────┘             └───────────────┘
```

---

## Directory Structure

```
crud/
├── PLAN.md                    # This file
├── README.md                  # Project documentation
│
├── backend/                   # Laravel API
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   │   └── ItemController.php
│   │   │   └── Middleware/
│   │   │       └── CheckMode.php
│   │   ├── Models/
│   │   │   └── Item.php
│   │   └── Services/
│   │       └── DatabaseSwitcher.php
│   ├── config/
│   │   └── database.php       # MySQL/SQLite config
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   ├── routes/
│   │   └── api.php
│   └── .env
│
├── frontend/                  # React TypeScript
│   ├── src/
│   │   ├── components/
│   │   │   ├── ItemForm.tsx
│   │   │   ├── ItemList.tsx
│   │   │   ├── ItemCard.tsx
│   │   │   └── ModeSelector.tsx  # Notification popup
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── context/
│   │   │   └── ModeContext.tsx
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
└── database.sqlite            # SQLite file (auto-created)
```

---

## Key Features

### 1. Online/Offline Mode Detection
- **On local dev**: A notification popup appears asking "Online or Offline?"
- **Selection stored**: localStorage + backend session
- **Backend switches**: Connection config changes based on mode

### 2. Database Switching Logic
```php
// Laravel Middleware - CheckMode.php
public function handle($request, Closure $next) {
    $mode = session('mode', config('app.default_mode'));
    
    if ($mode === 'offline') {
        config(['database.default' => 'sqlite']);
    } else {
        config(['database.default' => 'mysql']);
    }
    
    return $next($request);
}
```

### 3. CRUD Operations
- Create, Read, Update, Delete items
- Works identically in both modes
- Eloquent ORM abstracts database differences

---

## Implementation Steps

### Phase 1: Laravel Backend Setup
1. Initialize Laravel project
2. Configure database connections (MySQL + SQLite)
3. Create Item model and migration
4. Build DatabaseSwitcher service
5. Create CheckMode middleware
6. Build ItemController with CRUD endpoints
7. Define API routes

### Phase 2: React Frontend Setup
1. Initialize Vite + React + TypeScript
2. Set up project structure
3. Create types and API service
4. Build ModeContext for state management
5. Create ModeSelector notification popup
6. Build CRUD components (Form, List, Card)
7. Style with Tailwind CSS

### Phase 3: Integration & Testing
1. Connect frontend to backend API
2. Test online mode (MySQL)
3. Test offline mode (SQLite)
4. Verify mode switching works
5. Add error handling

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/items | List all items |
| POST | /api/items | Create item |
| GET | /api/items/{id} | Get single item |
| PUT | /api/items/{id} | Update item |
| DELETE | /api/items/{id} | Delete item |
| POST | /api/mode | Set online/offline mode |
| GET | /api/mode | Get current mode |

---

## Tech Stack Versions

| Technology | Version |
|------------|---------|
| React | 18.x |
| TypeScript | 5.x |
| Laravel | 10.x |
| PHP | 8.1+ |
| MySQL | 8.x |
| SQLite | 3.x |
| Vite | 5.x |
| Tailwind CSS | 3.x |
| Axios | 1.x |

---

## Environment Variables

### Backend (.env)
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=crud_app
DB_USERNAME=root
DB_PASSWORD=

SQLITE_PATH=../database.sqlite
APP_DEFAULT_MODE=online
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:8000/api
```

---

## Estimated Time
- Backend: ~2 hours
- Frontend: ~2 hours
- Integration: ~1 hour
- **Total: ~5 hours**

---

## Notes
- SQLite requires no server, perfect for offline mode
- Both databases use same Eloquent models
- Mode preference persists across sessions via localStorage
- Notification only shows on localhost (development)

---

**Ready to proceed? Confirm this plan and I'll start building!** 🚀

# Restaurant Analytics Backend

A Laravel 10 REST API for restaurant analytics with optimized queries and service layer architecture.

## 🚀 Features

- REST API endpoints for restaurant data
- Advanced analytics with SQL optimizations
- Service layer architecture
- Database migrations with indexes
- JSON data seeding
- CORS support
- Production-ready configuration

## 📋 Prerequisites

- PHP 8.2+
- Composer
- MySQL 8.0+
- Git

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/znabhi/restaurant-analytics.git
cd backend


### 2. Install Dependencies

```bash
composer install
```

### 3. Set Up Environment

Copy `.env.example` to `.env` and configure your database connection:

```bash
cp .env.example .env
```

Edit `.env` with your database credentials:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=restaurant_analytics
DB_USERNAME=root
DB_PASSWORD=
```

### 4. Generate Application Key

```bash
php artisan key:generate
```

### 5. Run Migrations

```bash
php artisan migrate
```

### 6. Seed the Database

```bash
php artisan db:seed
```

### 7. Start the Development Server

```bash
php artisan serve
```

The API will be available at `http://localhost:8000`.

## 🔧 API Endpoints

### Restaurants

- **GET** `/api/restaurants` - List all restaurants
- **GET** `/api/restaurants/{id}` - Get a specific restaurant
- **POST** `/api/restaurants` - Create a new restaurant
- **
PUT** `/api/restaurants/{id}` - Update a restaurant
- **DELETE** `/api/restaurants/{id}` - Delete a restaurant

### Analytics

- **GET** `/api/analytics/top-rated` - Get top-rated restaurants
- **GET** `/api/analytics/average-rating` - Get average rating by cuisine
- **GET** `/api/analytics/price-range` - Get restaurants by price range

## 📦 Deployment

For production deployment:

1. Set `APP_ENV=production` in `.env`
2. Run optimizations:
   ```bash
   php artisan config:cache
   php artisan route:cache
   php artisan view:cache
   ```
3. Set up a web server (Nginx/Apache) to point to the `public` directory



# Product Management API

A RESTful API built with NestJS for managing products with full CRUD operations, pagination, search, and soft delete functionality.

## 📋 Table of Contents

- [Setup Steps](#setup-steps)
- [Architecture](#architecture)
- [API Documentation](#api-documentation)
- [API Examples](#api-examples)
- [Screenshots](#screenshots)

## 🚀 Setup Steps

### Prerequisites

- **Node.js** (v18 or higher)
- **Python** (v3.11 or below) - Required for `sqlite3` package installation
  > ⚠️ **Important**: Python 3.12+ stopped support for an important package needed for installing sqlite3. Use Python 3.11 or below.

### Installation

1. **Clone the repository** (if applicable) or navigate to the server directory:

   ```bash
   cd server
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory:

   ```env
   PORT=3000
   NODE_ENV=development
   CORS_WHITELIST_URLS=http://localhost:3000 (or whatever port your frontend is running on)
   ```

4. **Run database migrations**:

   ```bash
   npm run migration:run
   ```

5. **Seed the database** (optional):

   ```bash
   # If you have a seeder script
   npm run seed
   ```

6. **Start the development server**:

   ```bash
   npm run start:dev
   ```

   The server will start on `http://localhost:3000` (or the port specified in your `.env` file).

### Available Scripts

- `npm run start:dev` - Start development server with auto-reload
- `npm run build` - Build the project for production
- `npm run start:prod` - Start production server
- `npm run migration:run` - Run database migrations
- `npm run migration:revert` - Revert last migration
- `npm run migration:generate --name migration-name` - Generate a new migration

## 🏗️ Architecture

### Technology Stack

- **Framework**: NestJS (Node.js)
- **Database**: SQLite with Sequelize ORM
- **Validation**: class-validator & class-transformer
- **Documentation**: Swagger/OpenAPI
- **Language**: TypeScript

### Project Structure

```
server/
├── src/
│   ├── config/              # Configuration files
│   │   ├── database.config.ts
│   │   └── env/              # Environment variables
│   ├── models/               # Sequelize models/entities
│   │   └── product.entity.ts
│   ├── product/              # Product feature module
│   │   ├── dto/              # Data Transfer Objects
│   │   │   ├── create-product.dto.ts
│   │   │   ├── update-product.dto.ts
│   │   │   └── query-products.dto.ts
│   │   ├── product.controller.ts
│   │   ├── product.service.ts
│   │   └── product.module.ts
│   ├── migrations/           # Database migrations
│   ├── interceptors/         # Global interceptors
│   │   ├── exception-filter.interceptor.ts
│   │   └── response.interceptor.ts
│   ├── middleware/           # Custom middleware
│   │   └── request-logger.middleware.ts
│   ├── app.module.ts         # Root module
│   └── main.ts               # Application entry point
├── data.sqlite3              # SQLite database file
└── package.json
```

### Architecture Patterns

#### 1. **Modular Architecture**

- Feature-based modules (ProductModule)
- Separation of concerns (Controller → Service → Repository)

#### 2. **Data Flow**

```
Request → Middleware → Controller → Service → Model/Database
                ↓
         Response Interceptor
                ↓
         Exception Filter
                ↓
         Client Response
```

#### 3. **Key Components**

- **Controllers**: Handle HTTP requests/responses, route definitions
- **Services**: Business logic and data manipulation
- **DTOs**: Data validation and transformation
- **Entities**: Database models with Sequelize
- **Interceptors**: Response transformation and exception handling
- **Middleware**: Request logging and preprocessing

#### 4. **Database Design**

- **Primary Keys**: UUID (auto-generated)
- **Soft Delete**: Enabled via `paranoid: true` (uses `deletedAt` column)
- **Timestamps**: Automatic `createdAt` and `updatedAt` management

## 📚 API Documentation

### Swagger UI

Once the server is running, access the interactive API documentation at:

```
http://localhost:3000/docs (depending on what port your server is running on)
```

The Swagger UI provides:

- Complete API endpoint documentation
- Request/response schemas
- Example payloads
- Try-it-out functionality

## 🔌 API Examples

### Base URL

```
http://localhost:3000
```

### 1. Create Product

**POST** `/api/products`

**Request Body**:

```json
{
  "title": "Wireless Mouse",
  "description": "Ergonomic wireless mouse with 2.4GHz connectivity",
  "price": 29.99,
  "stock": 100
}
```

**Response** (201 Created):

```json
{
  "success": true,
  "data": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "title": "Wireless Mouse",
    "description": "Ergonomic wireless mouse with 2.4GHz connectivity",
    "price": "29.99",
    "stock": 100,
    "createdAt": "2024-01-19T16:34:01.000Z",
    "updatedAt": "2024-01-19T16:34:01.000Z"
  }
}
```

**cURL Example**:

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Wireless Mouse",
    "description": "Ergonomic wireless mouse with 2.4GHz connectivity",
    "price": 29.99,
    "stock": 100
  }'
```

### 2. List Products (with Pagination & Search)

**GET** `/api/products?page=1&limit=10&search=mouse`

**Query Parameters**:

- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10, max: 100)
- `search` (optional): Search term for title or description

**Response** (200 OK):

```json
{
  "success": true,
  "data": {
    "data": [
      {
        "id": "123e4567-e89b-12d3-a456-426614174000",
        "title": "Wireless Mouse",
        "description": "Ergonomic wireless mouse with 2.4GHz connectivity",
        "price": "29.99",
        "stock": 100,
        "createdAt": "2024-01-19T16:34:01.000Z",
        "updatedAt": "2024-01-19T16:34:01.000Z"
      }
    ],
    "meta": {
      "total": 50,
      "page": 1,
      "limit": 10,
      "totalPages": 5
    }
  }
}
```

**cURL Example**:

```bash
curl "http://localhost:3000/api/products?page=1&limit=10&search=mouse"
```

### 3. Get Product by ID

**GET** `/api/products/:id`

**Response** (200 OK):

```json
{
  "success": true,
  "data": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "title": "Wireless Mouse",
    "description": "Ergonomic wireless mouse with 2.4GHz connectivity",
    "price": "29.99",
    "stock": 100,
    "createdAt": "2024-01-19T16:34:01.000Z",
    "updatedAt": "2024-01-19T16:34:01.000Z"
  }
}
```

**cURL Example**:

```bash
curl http://localhost:3000/api/products/123e4567-e89b-12d3-a456-426614174000
```

### 4. Update Product

**PUT** `/api/products/:id`

**Request Body** (all fields optional):

```json
{
  "title": "Wireless Mouse Pro",
  "price": 39.99,
  "stock": 150
}
```

**Response** (200 OK):

```json
{
  "success": true,
  "data": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "title": "Wireless Mouse Pro",
    "description": "Ergonomic wireless mouse with 2.4GHz connectivity",
    "price": "39.99",
    "stock": 150,
    "createdAt": "2024-01-19T16:34:01.000Z",
    "updatedAt": "2024-01-19T17:00:00.000Z"
  }
}
```

**cURL Example**:

```bash
curl -X PUT http://localhost:3000/api/products/123e4567-e89b-12d3-a456-426614174000 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Wireless Mouse Pro",
    "price": 39.99,
    "stock": 150
  }'
```

### 5. Delete Product (Soft Delete)

**DELETE** `/api/products/:id`

**Response** (204 No Content):

```
No response body
```

**cURL Example**:

```bash
curl -X DELETE http://localhost:3000/api/products/123e4567-e89b-12d3-a456-426614174000
```

### Error Responses

**400 Bad Request**:

```json
{
  "success": false,
  "error": {
    "message": "Validation failed",
    "statusCode": 400
  }
}
```

**404 Not Found**:

```json
{
  "success": false,
  "error": {
    "message": "Product with ID 123e4567-e89b-12d3-a456-426614174000 not found",
    "statusCode": 404
  }
}
```

## 📸 Screenshots

### Swagger API Documentation

![Swagger API Documentation](screenshots/swagger-api-docs.png)
_Interactive API documentation available at `/api` endpoint_

### API Response Example

![API Response](screenshots/api-response.png)
_Example of a successful product fetch response_

### Database Schema

![Database Schema](screenshots/database-schema.png)
_Product table structure with UUID primary key and soft delete support_

### Error Handling

![Error Response](screenshots/error-response.png)
_Example of validation error response_

---

## 🔑 Key Features

- ✅ **RESTful API** with proper HTTP methods
- ✅ **UUID Primary Keys** for all products
- ✅ **Soft Delete** functionality (paranoid mode)
- ✅ **Pagination** support (page, limit)
- ✅ **Search** functionality (title and description)
- ✅ **DTO Validation** with class-validator
- ✅ **Global Error Handling** with custom exception filters
- ✅ **Swagger Documentation** with example payloads
- ✅ **Request Logging** middleware
- ✅ **Response Transformation** interceptors
- ✅ **CORS** configuration for cross-origin requests

## 📝 Notes

- The database file (`data.sqlite3`) is created automatically in the project root
- Soft-deleted products are not returned in queries (handled by Sequelize paranoid mode)
- All timestamps are managed automatically by Sequelize
- Price is stored as DECIMAL(10,2) in the database but returned as string in API responses

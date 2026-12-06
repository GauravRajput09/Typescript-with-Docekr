# TypeScript Express & MongoDB CRUD API

A RESTful CRUD API built with **TypeScript**, **Express 5**, **Mongoose**, and **Docker**.

## Folder Structure

```text
src/
├── config/
│   └── db.ts               # MongoDB connection
├── controller/
│   └── item.controller.ts  # CRUD request handlers
├── middleware/
│   └── errorHandler.ts     # 404 & centralized error handling
├── model/
│   └── item.model.ts       # Mongoose Item schema & model
├── route/
│   └── item.route.ts       # Express routes for /api/items
└── index.ts                # App entry point
```

## Environment Variables

Copy `.env.example` to `.env` and adjust values as needed:

```env
PORT=9050
MONGO_URI=mongodb://127.0.0.1:27017/crud_app
```

## Run Locally

```bash
npm install
npm run dev
```

Or build and run the compiled JavaScript:

```bash
npm run build
npm start
```

## Run with Docker

```bash
docker compose up --build
```

The API will be available at `http://localhost:9050`.

## API Endpoints (`/api/items`)

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Health check |
| `POST` | `/api/items` | Create a new item |
| `GET` | `/api/items` | Get all items |
| `GET` | `/api/items/:id` | Get a single item by ID |
| `PUT` | `/api/items/:id` | Update an item by ID |
| `DELETE` | `/api/items/:id` | Delete an item by ID |

# BYS Shoes

Nike-inspired footwear storefront built with React, Node.js, and MySQL via XAMPP.

## Folder Structure

```text
BYS_Shoes/
|-- frontend/
|   |-- index.html
|   |-- package.json
|   |-- vite.config.js
|   `-- src/
|       |-- App.jsx
|       |-- main.jsx
|       |-- data/
|       |   `-- store.js
|       |-- components/
|       |   |-- CampaignGrid.jsx
|       |   |-- CategoryStrip.jsx
|       |   |-- CheckoutPanel.jsx
|       |   |-- Footer.jsx
|       |   |-- Hero3D.jsx
|       |   |-- Navbar.jsx
|       |   |-- ProductShowcase.jsx
|       |   |-- SectionTitle.jsx
|       |   |-- StoryPanel.jsx
|       |   `-- TopBar.jsx
|       `-- styles/
|           `-- globals.css
|-- backend/
|   |-- .env.example
|   |-- package.json
|   |-- sql/
|   |   `-- schema.sql
|   `-- src/
|       |-- app.js
|       |-- server.js
|       |-- config/
|       |   `-- db.js
|       |-- controllers/
|       |   |-- ordersController.js
|       |   `-- productsController.js
|       |-- data/
|       |   `-- mockProducts.js
|       `-- routes/
|           |-- orders.js
|           `-- products.js
`-- README.md
```

## Quick Start

1. Copy `backend/.env.example` to `backend/.env`.
2. Create the MySQL database in XAMPP and run `backend/sql/schema.sql`.
3. Install dependencies:
   - `cd frontend && npm install`
   - `cd backend && npm install`
4. Start both apps:
   - `cd backend && npm run dev`
   - `cd frontend && npm run dev`

Frontend: `http://localhost:5173`
Backend: `http://localhost:5000`

For this local XAMPP setup, MySQL is configured on port `3307`, so the backend `.env` uses `DB_PORT=3307`.

## Notes

- The frontend falls back to demo product data if the API or database is unavailable.
- The backend order endpoint also supports demo mode so you can test the UI before MySQL is ready.

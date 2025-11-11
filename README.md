# Full Stack Product Comparison Website

An end-to-end product comparison web app built with React (Vite) + Node/Express + MongoDB. Users can browse a catalog, select multiple products, and compare specs side-by-side. Includes authentication (signup/login with JWT) and login logging stored in MongoDB.

## Features
- Browse many products with images, brand, category, price
- Search and filter by category
- Select multiple products and compare specs in a responsive table
- Highlight lowest price automatically
- Clear comparison selection
- Signup/Login with JWT
- Login logs persisted in MongoDB (visible in MongoDB Compass)
- Modern responsive UI

## Tech Stack
- Frontend: React, Vite, React Router, Axios
- Backend: Node.js, Express.js, Mongoose
- Database: MongoDB (local or Atlas)

## Project Structure
```
fullstack-product-comparison/
  backend/
  frontend/
  README.md
  .gitignore
```

## Prerequisites
- Node.js >= 18
- MongoDB running locally (or provide an Atlas connection string)
- MongoDB Compass (optional) to view data and login logs

## Backend Setup
1. Navigate to backend folder
   ```
   cd fullstack-product-comparison/backend
   ```
2. Install dependencies
   ```
   npm install
   ```
3. Configure environment
   - The project includes a `.env` file with sensible defaults:
     ```
     MONGO_URI=mongodb://127.0.0.1:27017/product_compare
     PORT=5000
     JWT_SECRET=super_secret_change_me
     NODE_ENV=development
     ```
   - If using Atlas, replace `MONGO_URI` accordingly.
4. Start the server (development)
   ```
   npm run dev
   ```
5. Seeding
   - On first run, if the `products` collection is empty, the server auto-seeds a rich sample dataset.

### Backend API
- GET `/api/products` - list products
- GET `/api/products/:id` - get one product
- POST `/api/products` - create product (auth required)
- DELETE `/api/products/:id` - delete product (auth required)
- POST `/api/products/compare` - compare multiple product IDs
- POST `/api/auth/signup` - create an account
- POST `/api/auth/login` - login, returns token, logs the login

## Frontend Setup
1. Navigate to frontend folder
   ```
   cd ../frontend
   ```
2. Install dependencies
   ```
   npm install
   ```
3. Start the dev server
   ```
   npm run dev
   ```
4. Open the URL shown (typically `http://localhost:5173`)

## Configuration
- The frontend Axios base URL points to `http://localhost:5000/api` by default. Change in `frontend/src/services/api.js` if needed.
- Protected routes (creating/deleting products) require login.

## Notes
- Login logs are stored in `loginlogs` collection; open MongoDB Compass and connect to your `MONGO_URI` to view them.
- For production, adjust CORS, JWT secret, and build steps.

## Scripts
Backend:
- `npm run dev` - start with nodemon
- `npm start` - start server

Frontend:
- `npm run dev` - start Vite dev server
- `npm run build` - production build
- `npm run preview` - preview built app



# Packpals — React + Node.js recreation

A responsive multi-page recreation inspired by the public Packpals Jegtheme template. It includes a React/Vite frontend, Express API, MongoDB models, contact enquiry storage, newsletter subscriptions and blog endpoints.

## Pages included
- Home
- About
- Services
- Service Detail
- FAQ
- Pricing
- Blog
- Single Blog Post
- Contact

## Technology
- React 18 + Vite
- React Router
- Node.js + Express
- MongoDB + Mongoose
- Lucide icons
- Responsive custom CSS

## Original reference assets
The project currently references publicly accessible image files hosted on the original Packpals demo domain. They are not copied into this repository. Confirm the template's licence and image-use permissions with Jegtheme before production use. If you have a licensed template kit/download, replace the image URLs in `src/data.js` with locally licensed assets.

## Requirements
- Node.js 20+
- MongoDB 6+ (local or Atlas)

## Setup
```bash
npm install
cp .env.example .env
```
Edit `.env` and set your MongoDB connection string.

## Development
Run both frontend and backend:
```bash
npm run dev
```
Frontend: http://localhost:5173  
API: http://localhost:5000/api/health

## Seed sample blog records
```bash
npm run seed
```

## Production
```bash
npm run build
npm start
```
Express serves the Vite `dist` build and the API on the same port. Configure Nginx/HTTPS in front of Node for deployment.

## API endpoints
- `GET /api/health`
- `POST /api/contact` — `{ name, email, phone?, subject?, message }`
- `POST /api/newsletter` — `{ email }`
- `GET /api/posts`
- `GET /api/posts/:slug`

## Notes
- Contact and newsletter forms persist to MongoDB.
- Blog page content is seeded into MongoDB; the current React demo cards use local static data for consistent rendering.
- The demo contact information and placeholder business details should be replaced with the real business details.
- Pricing is sample content from the reference design and should be reviewed before publishing.

# SwiftCart – Online Sales & Delivery Platform

**Payment Method:** Cash on Delivery only

## Project Structure

```
swiftcart/
├── frontend/               # HTML + CSS + JavaScript
│   ├── index.html
│   ├── css/style.css
│   ├── js/
│   │   ├── app.js
│   │   └── cart.js
│   └── pages/
│       ├── cart.html
│       ├── tracking.html
│       ├── product.html
│       └── account.html
├── backend/                # Node.js + Express
│   ├── server.js
│   ├── package.json
│   ├── routes/
│   └── config/
└── database/
    └── schema.sql
```

## How to Run

### Frontend
Simply open `frontend/index.html` in your browser.

### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Server will start on http://localhost:5000

## Features
- Product listing & search
- Shopping cart (localStorage)
- Cash on Delivery checkout
- Order tracking page
- Responsive design
- REST API ready
- PostgreSQL schema included

## Tech Stack
- Frontend: HTML5, CSS3, Vanilla JavaScript
- Backend: Node.js, Express, Socket.io
- Database: PostgreSQL
- Payment: Cash on Delivery only

## Next Steps
1. Connect frontend to backend API
2. Add real product images
3. Implement user authentication
4. Build admin dashboard
5. Add live courier tracking

---
Built for speed and simplicity.
```
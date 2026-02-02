# MovieTicket - Movie Booking System

A clean and modern movie ticket booking application built with React, Node.js, Express, and Tailwind CSS.

## Features

- 🎬 Browse available movies
- 🎫 Book tickets with seat selection
- 📋 View booking history
- 📱 Responsive design
- ⚡ Fast and clean UI

## Tech Stack

**Frontend:**
- React 19
- React Router DOM
- Axios for API calls
- Tailwind CSS for styling
- Vite for development

**Backend:**
- Node.js
- Express.js
- CORS enabled
- In-memory data storage

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation & Setup

1. **Install Backend Dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Install Frontend Dependencies:**
   ```bash
   cd frontend
   npm install
   ```

### Running the Application

#### Option 1: Quick Start (Windows)
```bash
# From root directory
start.bat
```

#### Option 2: Manual Start

1. **Start Backend:**
   ```bash
   cd backend
   npm start
   # Server runs on http://localhost:5000
   ```

2. **Start Frontend:**
   ```bash
   cd frontend
   npm run dev
   # App runs on http://localhost:5173
   ```

## API Endpoints

- `GET /api/movies` - Get all movies
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get all bookings

## Usage

1. Open http://localhost:5173
2. Browse movies on home page
3. Click "Book Now" to book tickets
4. Fill booking form and confirm
5. View bookings in "My Bookings"

## Project Structure

```
movieticket/
├── backend/
│   ├── server.js          # Express server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── App.jsx        # Main app
│   │   └── main.jsx       # Entry point
│   └── package.json
└── start.bat             # Quick start script
```

## License

MIT License
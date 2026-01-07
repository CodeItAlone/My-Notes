# 📝 My Notes

A production-ready, full-stack note-taking application built with modern web technologies. Features a clean, responsive UI with real-time CRUD operations backed by MongoDB.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

## ✨ Features

- **Full CRUD Operations** - Create, read, update, and delete notes seamlessly
- **Real-time Validation** - Client-side form validation with instant feedback
- **Responsive Design** - Mobile-first approach with adaptive grid layouts
- **Toast Notifications** - Non-intrusive success/error feedback
- **Optimistic UI** - Smooth user experience with loading states
- **MongoDB Integration** - Persistent storage with Mongoose ODM
- **Clean Architecture** - Separation of concerns with reusable components

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 16 (App Router) |
| **Database** | MongoDB with Mongoose |
| **Styling** | Tailwind CSS |
| **Icons** | Lucide React |
| **Language** | JavaScript (ES6+) |

## 📁 Project Structure

```
├── app/
│   ├── api/notes/
│   │   ├── route.js           # GET all, POST new
│   │   └── [id]/route.js      # GET, PUT, DELETE by ID
│   ├── globals.css            # Global styles & animations
│   ├── layout.js              # Root layout
│   └── page.js                # Main dashboard
├── components/
│   ├── Modal.jsx              # Reusable modal wrapper
│   ├── NoteCard.jsx           # Note display card
│   ├── NoteForm.jsx           # Create/Edit form
│   ├── LoadingSpinner.jsx     # Skeleton loader
│   ├── EmptyState.jsx         # Empty state UI
│   ├── Toast.jsx              # Notification system
│   └── ConfirmDialog.jsx      # Delete confirmation
├── lib/
│   ├── db.js                  # MongoDB connection (singleton)
│   └── models/Note.js         # Mongoose schema
└── env.example                # Environment template
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB instance (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/CodeItAlone/My-Notes.git
   cd My-Notes
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Update `.env.local` with your MongoDB connection string:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📡 API Reference

### Notes Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/notes` | Fetch all notes (sorted by newest) |
| `POST` | `/api/notes` | Create a new note |
| `GET` | `/api/notes/:id` | Fetch a single note |
| `PUT` | `/api/notes/:id` | Update a note |
| `DELETE` | `/api/notes/:id` | Delete a note |

### Request/Response Examples

**Create Note**
```bash
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title": "My Note", "content": "Note content here"}'
```

**Response**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "My Note",
    "content": "Note content here",
    "createdAt": "2024-01-07T12:00:00.000Z",
    "updatedAt": "2024-01-07T12:00:00.000Z"
  }
}
```

## 🏗️ Architecture Decisions

### Database Connection Pattern
The MongoDB connection uses a **singleton pattern** with global caching to prevent connection pool exhaustion during Next.js hot reloads in development:

```javascript
// lib/db.js
let cached = global.mongoose;
if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}
```

### Component Design
Components follow the **single responsibility principle** with clear separation:
- **Presentational components** (`NoteCard`, `EmptyState`) handle UI rendering
- **Container logic** lives in `page.js` managing state and API calls
- **Utility components** (`Modal`, `Toast`) are fully reusable

## 🧪 Running Tests

```bash
npm run test        # Run unit tests
npm run test:e2e    # Run end-to-end tests
```

## 📦 Production Build

```bash
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Built with ❤️ using Next.js and MongoDB
</p>

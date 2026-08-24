# Basic Full Stack MERN Functionality Project

A full-stack MERN (MongoDB, Express, React, Node.js) web application demonstrating core features including image uploading, data persistence, and feed management.

---

## 🚀 Features

- **Create Post**: Upload image files along with custom captions.
- **Cloud Image Storage**: Integrated with **ImageKit** for fast and reliable cloud storage of uploaded media.
- **Database Persistence**: Store post metadata (image URLs and captions) seamlessly in **MongoDB**.
- **Interactive Feed**: Display live list of created posts dynamically on the frontend feed page.
- **Responsive Navigation**: Easy-to-use navbar to switch between creating posts and viewing the feed.

---

## 🛠️ Tech Stack

### **Frontend**
- **React**: Component-based user interface.
- **Vite**: Ultra-fast build tool and development server.
- **Tailwind CSS / Custom CSS**: Modern styling and layout.
- **Axios / Fetch**: HTTP client for API communication.

### **Backend**
- **Node.js & Express**: RESTful backend server framework.
- **MongoDB & Mongoose**: NoSQL database for post schema management.
- **Multer**: Middleware for handling `multipart/form-data` file uploads.
- **ImageKit Node.js SDK**: Cloud image storage integration.
- **CORS & dotenv**: Handling cross-origin requests and environment variable configuration.

---

## 📁 Directory Structure

```text
Basic full stack Mern funtionality Project/
├── Backend/
│   ├── src/
│   │   ├── db/
│   │   │   └── db.js               # MongoDB connection logic
│   │   ├── models/
│   │   │   └── post.model.js       # Mongoose Post schema
│   │   ├── services/
│   │   │   └── storage.service.js  # ImageKit file upload service
│   │   └── app.js                  # Express app & route definitions
│   ├── .env.example                # Template for environment variables
│   ├── server.js                   # Backend entry point
│   └── package.json                # Backend dependencies
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx          # Top navigation component
│   │   ├── pages/
│   │   │   ├── CreatePost.jsx      # Page for uploading post & caption
│   │   │   └── Feed.jsx            # Feed page displaying all posts
│   │   ├── App.jsx                 # Main application router/view
│   │   └── main.jsx                # React entry point
│   ├── index.html                  # HTML template
│   ├── vite.config.js              # Vite bundler configuration
│   └── package.json                # Frontend dependencies
│
├── .gitignore                      # Git ignore rules for node_modules & secrets
└── README.md                       # Project documentation
```

---

## ⚙️ Getting Started

Follow these steps to set up and run the application locally.

### Prerequisites

Make sure you have installed:
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [npm](https://www.npmjs.com/)
- A **MongoDB** database instance (local or MongoDB Atlas connection string)
- An **ImageKit** account for image upload API keys

---

### 1. Backend Setup

1. Open a terminal and navigate to the `Backend` directory:
   ```bash
   cd Backend
   ```

2. Install backend dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Open `.env` and fill in your actual credentials:
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
   ```

5. Start the backend server:
   ```bash
   npm start
   # or for development mode if nodemon is configured:
   npx nodemon server.js
   ```
   *The server will run on `http://localhost:3000`.*

---

### 2. Frontend Setup

1. Open a new terminal window and navigate to the `Frontend` directory:
   ```bash
   cd Frontend
   ```

2. Install frontend dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend application will run on `http://localhost:5173` (or the port specified by Vite).*

---

## 📡 API Endpoints

| Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- |
| `POST` | `/create-post` | Upload an image and create a new post | `multipart/form-data` (`image`: File, `caption`: String) |
| `GET`  | `/posts` | Fetch all posts ordered by newest first | None |

---

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).

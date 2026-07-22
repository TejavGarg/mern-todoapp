# MERN To-Do List App — Task 2

A full-stack To-Do List app built with MongoDB, Express, React (Vite), and Node.js.

## Project Structure
```
mern-todo/
├── backend/
│   ├── models/Task.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## 1. Set up MongoDB Atlas (free cloud database)
1. Go to https://www.mongodb.com/cloud/atlas/register and create a free account.
2. Create a **free (M0) cluster**.
3. Under **Database Access**, create a database user with a username and password.
4. Under **Network Access**, add `0.0.0.0/0` (allow access from anywhere) for development.
5. Click **Connect → Drivers**, copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<username>` and `<password>` with your actual credentials, and add a database name before the `?`, e.g. `.../todoapp?retryWrites=true...`

## 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```
Open `.env` and paste your MongoDB connection string into `MONGO_URI`.

Run the server:
```bash
npm run dev     # if nodemon is installed
# or
npm start
```
You should see:
```
✅ MongoDB Connected
🚀 Server running on http://localhost:5000
```

Test it in **Postman** or your browser:
- `GET http://localhost:5000/tasks` → returns `[]` initially
- `POST http://localhost:5000/add` with JSON body `{ "text": "Buy groceries" }`

## 3. Frontend Setup
Open a **second terminal**:
```bash
cd frontend
npm install
npm run dev
```
This starts the React app (Vite) — usually at `http://localhost:5173`.

## 4. Use the App
1. Make sure the backend (port 5000) and frontend (port 5173) are both running.
2. Open `http://localhost:5173` in your browser.
3. Type a task and click **Add Task** — it saves to MongoDB and appears in the list instantly.
4. Refresh the page — your tasks persist because they're stored in MongoDB Atlas.

## How It Works (for your understanding)
- **React (frontend)** uses `axios` to call the Express API.
  - On page load, `useEffect` calls `GET /tasks` to fetch and display existing tasks.
  - Clicking "Add Task" calls `POST /add` with the task text, then adds the returned task to local state so it shows immediately.
- **Express (backend)** exposes two routes:
  - `POST /add` — validates the input, creates a new `Task` document, saves it to MongoDB, returns it.
  - `GET /tasks` — fetches all tasks from MongoDB, sorted newest first.
- **MongoDB (database)** stores each task as a document with `text` and `createdAt` fields, defined by the Mongoose schema in `models/Task.js`.
- **CORS** middleware on the backend allows the React app (different port) to talk to the Express server.

## Troubleshooting
- **"Could not connect to server"** in the browser → backend isn't running, or `MONGO_URI` is wrong/unreachable.
- **MongoServerError: bad auth** → double-check username/password in your connection string (special characters in the password must be URL-encoded).
- **CORS error** → make sure `app.use(cors())` is in `server.js` and the backend is actually running on port 5000.

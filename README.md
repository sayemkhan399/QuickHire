# QuickHire 🚀

A full-stack job hiring platform that allows employers to post jobs and candidates to browse and apply for positions — all in one place.

## 🗂️ Project Structure

```
QuickHire/
├── client/          # React frontend
└── server/          # Node.js + Express backend
```

## 🛠️ Tech Stack

### Frontend (Client)
- **React** – UI library
- **Vite** – Fast development build tool

### Backend (Server)
- **Node.js** – Runtime environment
- **Express.js** – Web framework
- **MongoDB** – NoSQL database (via MongoDB Atlas)
- **CORS** – Cross-origin resource sharing
- **dotenv** – Environment variable management

---

## ⚙️ Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (or local MongoDB instance)

---

## 🚀 Getting Started (Run Locally)

### 1. Clone the Repository

```bash
git clone https://github.com/sayemkhan399/QuickHire.git
cd QuickHire
```

---

### 2. Set Up the Backend (Server)

```bash
cd server
npm install
```

Create a `.env` file inside the `server/` directory:

```env
DB_USER=your_mongodb_username
DB_PASSWORD=your_mongodb_password
PORT=5002
```

Start the server:

```bash
node index.js
```

The server will run at: **http://localhost:5002**

---

### 3. Set Up the Frontend (Client)

```bash
cd ../client
npm install
npm run dev
```

The client will run at: **http://localhost:5173** (default Vite port)

---

## 📡 API Endpoints

| Method   | Endpoint            | Description              |
|----------|---------------------|--------------------------|
| `GET`    | `/jobs`             | Fetch all jobs           |
| `GET`    | `/jobs/:id`         | Fetch a single job by ID |
| `POST`   | `/jobs`             | Post a new job           |
| `DELETE` | `/jobs/:id`         | Delete a job by ID       |
| `POST`   | `/applications`     | Submit a job application |

---

## 🌱 Environment Variables

The server requires the following environment variables in a `.env` file:

| Variable      | Description                   |
|---------------|-------------------------------|
| `DB_USER`     | MongoDB Atlas username        |
| `DB_PASSWORD` | MongoDB Atlas password        |
| `PORT`        | Server port (default: `5002`) |

> ⚠️ Never commit your `.env` file to version control.

---

## 📁 Folder Details

### `server/`
- `index.js` – Main Express server file with all API routes and MongoDB connection
- `package.json` – Server dependencies

### `client/`
- React-based frontend for browsing and applying to jobs

---

##Admin
    gmail: admin@gmail.com
    password: 123456




> Built with ❤️ by [sayemkhan399](https://github.com/sayemkhan399)

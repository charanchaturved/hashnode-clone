Hashnode Clone — Developer Blogging Platform

A full-stack MERN developer blogging platform that allows programmers to write technical articles in Markdown with live syntax highlighting, manage drafts, and discover posts by technology tags.

Features

• User Authentication: Secure registration and login using JWT and bcryptjs password hashing.
• Markdown Editor & Live Preview: Split-screen editor with real-time Markdown rendering and code syntax highlighting.
• Drafts & Publishing Workflow: Save articles as private drafts or publish them to the public home feed.
• Author Dashboard & Profiles: Manage personal posts (Edit, Unpublish, Delete) and customize author bio and avatar.
• Search & Tag Filtering: Filter articles by technology tags (e.g., #react, #mongodb) or search by keyword.

Tech Stack

• Frontend: React, Vite, React Router, Axios
• Backend: Node.js, Express, JWT, bcryptjs
• Database: MongoDB & Mongoose

Local Setup Instructions


1. Clone the Repository

bash
git clone <your-github-repo-url>
cd hashnode-clone
.

2. Backend Setup

bash
cd server
npm install
.
Create a .env file inside the server folder:
env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
.
Start the backend server:
bash
npm run dev
.

3. Frontend Setup

Open a new terminal:
bash
cd client
npm install
.
Create a .env file inside the client folder:
env
VITE_API_URL=http://localhost:5000/api
.
Start the frontend application:
bash
npm run dev
.
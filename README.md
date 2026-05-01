# TeamTask - Collaborative Project Manager

A full-stack project management application built with the MERN stack (React, Express, MongoDB) featuring role-based access control, task tracking, and a modern UI.

## Features

- **Authentication**: Secured Sign up and Login with password hashing and JWT.
- **Roles**: Admin (Create projects/tasks) and Member (View projects/update task status).
- **Projects**: Create and manage shared project workspaces.
- **Tasks**: Kanban-style task tracking with status updates and priorities.
- **Responsive Design**: Beautiful, mobile-friendly UI using Tailwind CSS.

## Tech Stack

- **Frontend**: React (with Vite), Tailwind CSS, Lucide Icons.
- **Backend**: Node.js, Express.
- **Database**: MongoDB (via Mongoose).
- **Authentication**: JWT & Bcryptjs.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account or local MongoDB instance.

## Setup Instructions

### 1. Clone the repository
```bash
git clone <repository-url>
cd team-task-manager
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory:
```env
MONGODB_URI="your_mongodb_connection_string"
JWT_SECRET="your_secure_random_string"
```

### 4. Run the application locally

In the root directory, run:
```bash
npm run dev
```
The server will start at `http://localhost:3000`. This command runs both the Express backend and the Vite frontend.

## How to use

1. **Sign Up**: Create an account. Choose "Admin" if you want to create your own projects.
2. **Projects**: Navigate to the Projects tab to create a new workspace.
3. **Tasks**: Inside a project, add tasks (Admins) or update task statuses by selecting the status dropdown (Admins & Members).
4. **Dashboard**: View your team's overall progress on the dashboard.

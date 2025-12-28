# SkillSync 🚀

**SkillSync** is a comprehensive platform that connects students and professionals for collaborative projects and internship opportunities. Match with team members based on complementary skills, discover exciting projects, and find the perfect internship to advance your career.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### For Users

- **Skill-Based Matching**: Find projects and internships that match your skills
- **Collaborative Projects**: Create, join, and manage team projects
- **Internship Discovery**: Browse and apply for internship opportunities
- **Personalized Recommendations**: Get AI-powered suggestions based on your profile
- **Profile Management**: Showcase your skills, projects, and achievements
- **Real-time Updates**: Track application status and project progress

### For Organizations

- **Post Internships**: Share internship opportunities with talented candidates
- **Manage Applications**: Review and track applicant submissions
- **Skill-Based Filtering**: Find candidates with specific skill sets

## 🛠️ Tech Stack

### Frontend

- **React 18** - UI library
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Vite** - Build tool

### Backend

- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing

## 📁 Project Structure

```
skillsync/
│
├── Frontend/                 # React Frontend
│   ├── public/
│   │   └── index.html       # HTML entry point
│   │
│   ├── src/
│   │   ├── assets/          # Images, icons, illustrations
│   │   ├── components/      # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── Loader.jsx
│   │   │
│   │   ├── pages/           # Application pages
│   │   │   ├── Landing.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Internships.jsx
│   │   │   └── Profile.jsx
│   │   │
│   │   ├── features/        # Redux slices / logic
│   │   │   ├── auth/
│   │   │   ├── project/
│   │   │   └── internship/
│   │   │
│   │   ├── services/        # API calls
│   │   │   └── api.js
│   │   │
│   │   ├── utils/           # Helpers & constants
│   │   │   ├── authHelpers.js
│   │   │   └── suggestions.js
│   │   │
│   │   ├── App.jsx          # Root component
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   │
│   ├── package.json
│   ├── tailwind.config.js
│   └── .gitignore
│
├── Backend/                 # Node.js Backend
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js        # MongoDB connection
│   │   │   └── env.js       # Environment configuration
│   │   │
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Project.js
│   │   │   └── Internship.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── projectController.js
│   │   │   └── internshipController.js
│   │   │
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── projectRoutes.js
│   │   │   └── internshipRoutes.js
│   │   │
│   │   ├── middleware/
│   │   │   └── authMiddleware.js
│   │   │
│   │   ├── utils/
│   │   │   └── suggestions.js
│   │   │
│   │   ├── app.js           # Express app configuration
│   │   └── server.js        # Server entry point
│   │
│   ├── package.json
│   ├── .env                 # Environment variables
│   └── .gitignore
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** (local installation or MongoDB Atlas account)
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/skillsync.git
   cd skillsync
   ```

2. **Install Frontend dependencies**

   ```bash
   cd Frontend
   npm install
   ```

3. **Install Backend dependencies**
   ```bash
   cd ../Backend
   npm install
   ```

## 🔧 Environment Variables

### Backend (.env)

Create a `.env` file in the `Backend` directory:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/skillsync
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=30d
CLIENT_URL=http://localhost:5173
```

### Frontend

Create a `.env` file in the `Frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

## ▶️ Running the Application

### Development Mode

1. **Start MongoDB** (if running locally)

   ```bash
   mongod
   ```

2. **Start Backend Server**

   ```bash
   cd Backend
   npm run dev
   ```

   Backend will run on `http://localhost:5000`

3. **Start Frontend Development Server**
   ```bash
   cd Frontend
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

### Production Build

**Frontend:**

```bash
cd Frontend
npm run build
```

**Backend:**

```bash
cd Backend
npm start
```

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint             | Description       | Auth Required |
| ------ | -------------------- | ----------------- | ------------- |
| POST   | `/api/auth/register` | Register new user | No            |
| POST   | `/api/auth/login`    | Login user        | No            |
| GET    | `/api/auth/me`       | Get current user  | Yes           |

### Project Endpoints

| Method | Endpoint            | Description        | Auth Required |
| ------ | ------------------- | ------------------ | ------------- |
| GET    | `/api/projects`     | Get all projects   | No            |
| GET    | `/api/projects/:id` | Get single project | No            |
| POST   | `/api/projects`     | Create project     | Yes           |
| PUT    | `/api/projects/:id` | Update project     | Yes           |
| DELETE | `/api/projects/:id` | Delete project     | Yes           |

### Internship Endpoints

| Method | Endpoint                     | Description           | Auth Required |
| ------ | ---------------------------- | --------------------- | ------------- |
| GET    | `/api/internships`           | Get all internships   | No            |
| GET    | `/api/internships/:id`       | Get single internship | No            |
| POST   | `/api/internships`           | Create internship     | Yes           |
| PUT    | `/api/internships/:id`       | Update internship     | Yes           |
| POST   | `/api/internships/:id/apply` | Apply to internship   | Yes           |

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Your Name** - _Initial work_

## 🙏 Acknowledgments

- Thanks to all contributors who have helped with this project
- Inspiration from various collaboration platforms
- Open source community for amazing tools and libraries

---

**Note**: Remember to add images to the `Frontend/src/assets/` directory for:

- Logo and branding materials
- Hero images for landing page
- Icons for UI elements
- Illustrations for features
- Default avatars for user profiles

Made with ❤️ by the SkillSync Team

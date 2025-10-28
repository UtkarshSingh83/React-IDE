# CipherStudio - Browser-Based React IDE

CipherStudio is a fully-featured browser-based React IDE that allows you to create, edit, and preview React projects directly in your browser. Similar to CodeSandbox and NextLeap, CipherStudio provides a complete development environment with file management, live preview, and project persistence.

## ✨ Features

### Core Features
- **File Management**: Create, delete, and organize project files with a user-friendly interface
- **Code Editor**: Rich code editing experience powered by Monaco Editor with syntax highlighting
- **Live Preview**: Real-time preview of your React components using Sandpack
- **Save & Load Projects**: Projects are automatically saved to localStorage and can be synced with backend
- **Clean UI/UX**: Modern, intuitive interface with dark/light theme support

### Bonus Features
- ✅ **Theme Switcher**: Toggle between dark and light modes
- ✅ **Login/Register**: User authentication system for project persistence
- ✅ **Autosave**: Automatic project saving every 30 seconds (configurable)
- ✅ **Responsive Design**: Works seamlessly on desktop and tablet screens
- ✅ **File Organization**: Organize files in folders with expand/collapse
- ✅ **Project Management**: Create multiple projects and switch between them

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI framework
- **Monaco Editor** - Code editor
- **Sandpack** - React code execution engine
- **React Router** - Navigation
- **Context API** - State management
- **Axios** - API communication

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Deployment
- **Frontend**: Vercel (recommended)
- **Backend**: Render (recommended)
- **Database**: MongoDB Atlas (recommended)

## 📁 Project Structure

```
CipherStudio/
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── Sidebar.js
│   │   │   ├── CodeEditor.js
│   │   │   ├── Preview.js
│   │   │   ├── Login.js
│   │   │   └── Register.js
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   ├── ProjectContext.js
│   │   │   └── ThemeContext.js
│   │   ├── styles/
│   │   │   ├── Header.css
│   │   │   ├── Sidebar.css
│   │   │   ├── CodeEditor.css
│   │   │   ├── Preview.css
│   │   │   ├── Auth.css
│   │   │   └── App.css
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Project.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── projects.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas)

### Installation

1. **Backend Setup**
```bash
cd backend
npm install
```

2. **Create `.env` file in backend directory**
```env
PORT=5000
MONGODB_URI=your-mongodb-connection-string
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

3. **Start the backend server**
```bash
npm run dev
```

4. **Frontend Setup** (in a new terminal)
```bash
cd frontend
npm install
```

5. **Create `.env` file in frontend directory**
```env
REACT_APP_API_URL=http://localhost:5000
```

6. **Start the frontend**
```bash
npm start
```

The application will open at `http://localhost:3000`

## 📖 Usage Guide

### Creating a Project
1. Register or login to your account
2. A default project is automatically created
3. Start editing the `App.js` file

### Adding Files
1. Click the `+` button in the sidebar
2. Enter the file name (e.g., `Component.js`)
3. Start writing your React code

### Saving Your Work
- **Manual Save**: Click the save icon in the header
- **Autosave**: Automatically saves every 30 seconds (can be toggled)

### Switching Themes
- Click the moon/sun icon in the header to toggle between dark and light themes

### Running Code
- Your code runs automatically in the preview panel on the right
- Changes are reflected in real-time as you type

## 🔧 Configuration

### Autosave Settings
You can toggle autosave on/off from the header. When enabled, projects are automatically saved every 30 seconds.

### API Configuration
Update the API URL in `frontend/.env` if your backend is hosted on a different domain:
```env
REACT_APP_API_URL=
```

## 🌐 Deployment

### Frontend (Vercel)
1. Push your code to GitHub
2. Import your repository on Vercel
3. Set environment variable: `REACT_APP_API_URL`
4. Deploy

### Backend (Render)
1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set environment variables:
   - `PORT`
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `NODE_ENV`
4. Deploy

### MongoDB Atlas
1. Create a free account on MongoDB Atlas
2. Create a new cluster
3. Get your connection string
4. Add it to your backend `.env` file
5. Whitelist IP addresses (0.0.0.0/0 for Render)

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ProjectProvider, useProject } from './context/ProjectContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import CodeEditor from './components/CodeEditor';
import Preview from './components/Preview';
import Login from './components/Login';
import Register from './components/Register';
import './styles/App.css';

const MainContent = () => {
  const { isAuthenticated, loading } = useAuth();
  const { currentProject, createProject, fetchProjects } = useProject();
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    if (isAuthenticated && !currentProject) {
      fetchProjects();
    }
    
    // Create a default project if none exists
    if (!currentProject && !loading) {
      const timer = setTimeout(() => {
        createProject('My First Project');
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, currentProject, fetchProjects, loading, createProject]);

  // Show login if not authenticated
  if (!isAuthenticated && !loading) {
    return showRegister ? 
      <Register onSwitchToLogin={() => setShowRegister(false)} /> : 
      <Login onSwitchToRegister={() => setShowRegister(true)} />;
  }

  // Show loading
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Header />
      <div className="main-content">
        <Sidebar />
        <div className="editor-preview-container">
          <CodeEditor />
        </div>
        <div className="preview-container">
          <Preview />
        </div>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ProjectProvider>
          <MainContent />
        </ProjectProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;


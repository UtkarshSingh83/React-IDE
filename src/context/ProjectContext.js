import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import axios from 'axios';

const ProjectContext = createContext();

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject must be used within ProjectProvider');
  }
  return context;
};

export const ProjectProvider = ({ children }) => {
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
  const [projects, setProjects] = useState([]);
  const [currentProject, setCurrentProject] = useState(null);
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [autosave, setAutosave] = useState(true);
  const [autosaveInterval, setAutosaveInterval] = useState(null);
  const [previewEntryPath, setPreviewEntryPath] = useState(null);

  // Initialize with default project if not authenticated
  useEffect(() => {
    const savedProject = localStorage.getItem('currentProject');
    if (savedProject && !currentProject) {
      try {
        const project = JSON.parse(savedProject);
        setCurrentProject(project);
        setFiles(project.files || []);
      } catch (error) {
        console.error('Failed to load project from localStorage:', error);
      }
    }
  }, []);

  // Autosave functionality
  useEffect(() => {
    if (autosave && currentProject) {
      const interval = setInterval(() => {
        saveProject(currentProject);
      }, 30000); // Autosave every 30 seconds
      setAutosaveInterval(interval);
      return () => clearInterval(interval);
    }
  }, [autosave, currentProject, files]);

  // Fetch all projects
  const fetchProjects = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/projects`);
      setProjects(response.data);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Failed to fetch projects:', error);
      return { success: false, error: error.message };
    }
  };

  // Load a project
  const loadProject = async (projectId) => {
    try {
      if (projectId && axios.defaults.headers.common['Authorization']) {
        // Load from API
        const response = await axios.get(`${API_URL}/api/projects/${projectId}`);
        const project = response.data;
        setCurrentProject(project);
        setFiles(project.files || []);
        setSelectedFile(null);
      } else {
        // Load from localStorage
        const localProject = projects.find(p => p.id === projectId) || 
                            JSON.parse(localStorage.getItem('currentProject'));
        if (localProject) {
          setCurrentProject(localProject);
          setFiles(localProject.files || []);
          setSelectedFile(null);
        }
      }
    } catch (error) {
      console.error('Failed to load project:', error);
    }
  };

  // Create new project
  const createProject = (name = 'Untitled Project') => {
    const appJs = `import React, { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: '20px', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1>Welcome to CipherStudio</h1>
      <p>Edit this file to get started!</p>
      <button 
        onClick={() => setCount(count + 1)}
        style={{ padding: '10px 20px', fontSize: '16px', margin: '10px', cursor: 'pointer' }}
      >
        Count: {count}
      </button>
    </div>
  );
}
`;

    const indexJs = `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './src/App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
`;

    const newProject = {
      id: uuidv4(),
      name,
      files: [
        { name: 'App.js', path: '/src/App.js', content: appJs },
        { name: 'index.js', path: '/index.js', content: indexJs }
      ],
      description: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setCurrentProject(newProject);
    setFiles(newProject.files);
    setSelectedFile(newProject.files[0]);
    saveProject(newProject);
    return newProject;
  };

  // Save project
  const saveProject = async (project = currentProject) => {
    if (!project) return;

    const projectToSave = {
      ...project,
      files,
      updatedAt: new Date().toISOString()
    };

    // Save to localStorage
    localStorage.setItem('currentProject', JSON.stringify(projectToSave));

    // Save to API if authenticated
    if (projectToSave._id && axios.defaults.headers.common['Authorization']) {
      try {
        await axios.put(`${API_URL}/api/projects/${projectToSave._id}`, projectToSave);
        setCurrentProject({ ...currentProject, ...projectToSave });
      } catch (error) {
        console.error('Failed to save project to API:', error);
      }
    } else if (axios.defaults.headers.common['Authorization']) {
      // Create new project in API
      try {
        const response = await axios.post(`${API_URL}/api/projects`, projectToSave);
        setCurrentProject({ ...currentProject, ...projectToSave, _id: response.data._id });
      } catch (error) {
        console.error('Failed to create project in API:', error);
      }
    }
  };

  // Add file
  const addFile = (name, content = '') => {
    const newFile = {
      name,
      content,
      path: `/src/${name}`
    };
    
    if (!files.find(f => f.path === newFile.path)) {
      setFiles([...files, newFile]);
      setSelectedFile(newFile);
      return newFile;
    }
    return null;
  };

  // Delete file
  const deleteFile = (filePath) => {
    const updatedFiles = files.filter(f => f.path !== filePath);
    setFiles(updatedFiles);
    
    if (selectedFile?.path === filePath) {
      setSelectedFile(updatedFiles[0] || null);
    }

    if (previewEntryPath === filePath) {
      setPreviewEntryPath(null);
    }
  };

  // Update file content
  const updateFile = (filePath, content) => {
    setFiles(files.map(file => 
      file.path === filePath ? { ...file, content } : file
    ));
    
    if (selectedFile?.path === filePath) {
      setSelectedFile({ ...selectedFile, content });
    }
  };

  // Rename file
  const renameFile = (oldPath, newName) => {
    const newPath = oldPath.substring(0, oldPath.lastIndexOf('/')) + `/${newName}`;
    
    setFiles(files.map(file => 
      file.path === oldPath ? { ...file, name: newName, path: newPath } : file
    ));
    
    if (selectedFile?.path === oldPath) {
      setSelectedFile({ ...selectedFile, name: newName, path: newPath });
    }

    if (previewEntryPath === oldPath) {
      setPreviewEntryPath(newPath);
    }
  };

  // Request live preview for the currently selected file (or provided path)
  const previewFile = (path) => {
    const target = path || selectedFile?.path;
    if (!target) return;
    const ext = target.split('.').pop();
    if (['js', 'jsx', 'ts', 'tsx'].includes(ext)) {
      setPreviewEntryPath(target);
    }
  };

  const value = {
    projects,
    currentProject,
    files,
    selectedFile,
    autosave,
    setAutosave,
    setSelectedFile,
    fetchProjects,
    loadProject,
    createProject,
    saveProject,
    addFile,
    deleteFile,
    updateFile,
    renameFile
    , previewEntryPath
    , setPreviewEntryPath
    , previewFile
  };

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  );
};


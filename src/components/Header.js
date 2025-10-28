import React from 'react';
import { FaMoon, FaSun, FaSave, FaUser, FaSignOutAlt, FaPlay } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useProject } from '../context/ProjectContext';
import '../styles/Header.css';

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout, isAuthenticated } = useAuth();
  const { currentProject, saveProject, autosave, setAutosave, previewFile, selectedFile } = useProject();

  const handleSave = () => {
    saveProject();
  };

  return (
    <header className="header">
      <div className="header-left">
        <h1 className="logo">CipherStudio</h1>
      </div>

      <div className="header-center">
        {currentProject && (
          <span className="project-name">{currentProject.name}</span>
        )}
      </div>

      <div className="header-right">
        {isAuthenticated && user && (
          <div className="user-info">
            <FaUser />
            <span>{user.username}</span>
          </div>
        )}

        <button
          className="icon-btn"
          onClick={handleSave}
          title="Save Project"
        >
          <FaSave />
        </button>

        <button
          className="icon-btn"
          onClick={() => previewFile()}
          title={selectedFile ? `Preview ${selectedFile.name}` : 'Preview current file'}
        >
          <FaPlay />
        </button>

        <label className="autosave-toggle">
          <input
            type="checkbox"
            checked={autosave}
            onChange={(e) => setAutosave(e.target.checked)}
          />
          <span className="toggle-label">Autosave</span>
        </label>

        <button
          className="icon-btn theme-toggle"
          onClick={toggleTheme}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? <FaMoon /> : <FaSun />}
        </button>

        {isAuthenticated && (
          <button
            className="icon-btn logout-btn"
            onClick={logout}
            title="Logout"
          >
            <FaSignOutAlt />
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;


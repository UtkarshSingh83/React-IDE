import React, { useState } from 'react';
import { FaPlus, FaFile, FaFolder, FaTrash, FaFolderOpen } from 'react-icons/fa';
import { useProject } from '../context/ProjectContext';
import '../styles/Sidebar.css';

const Sidebar = () => {
  const { files, selectedFile, setSelectedFile, addFile, deleteFile } = useProject();
  const [newFileName, setNewFileName] = useState('');
  const [showNewFileInput, setShowNewFileInput] = useState(false);
  const [folders, setFolders] = useState(['src']);
  const [expandedFolders, setExpandedFolders] = useState(['src']);

  // Derive folders from file paths
  React.useEffect(() => {
    const setOfFolders = new Set(['src']);
    files.forEach(f => {
      const parts = f.path.split('/').filter(Boolean);
      if (parts.length > 1) {
        setOfFolders.add(parts[0]);
      }
    });
    setFolders(Array.from(setOfFolders));
  }, [files]);

  const handleAddFile = () => {
    if (newFileName.trim()) {
      const fileName = newFileName.endsWith('.js') 
        ? newFileName 
        : `${newFileName}.js`;
      addFile(fileName, '');
      setNewFileName('');
      setShowNewFileInput(false);
    }
  };

  const handleDeleteFile = (e, file) => {
    e.stopPropagation();
    if (window.confirm(`Delete ${file.name}?`)) {
      deleteFile(file.path);
    }
  };

  const toggleFolder = (folderName) => {
    setExpandedFolders(prev =>
      prev.includes(folderName)
        ? prev.filter(f => f !== folderName)
        : [...prev, folderName]
    );
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h3>Files</h3>
        <button
          className="add-file-btn"
          onClick={() => setShowNewFileInput(true)}
          title="Add New File"
        >
          <FaPlus />
        </button>
      </div>

      {showNewFileInput && (
        <div className="new-file-input">
          <input
            type="text"
            placeholder="File name..."
            value={newFileName}
            onChange={(e) => setNewFileName(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') handleAddFile();
              if (e.key === 'Escape') setShowNewFileInput(false);
            }}
            onBlur={() => {
              if (!newFileName.trim()) setShowNewFileInput(false);
            }}
            autoFocus
          />
        </div>
      )}

      <div className="file-tree">
        {folders.map(folder => (
          <div key={folder}>
            <div
              className="folder-item"
              onClick={() => toggleFolder(folder)}
            >
              {expandedFolders.includes(folder) ? (
                <FaFolderOpen />
              ) : (
                <FaFolder />
              )}
              <span>{folder}</span>
            </div>
            {expandedFolders.includes(folder) && (
              <div className="folder-content">
                {files
                  .filter(file => file.path.startsWith(`/${folder}`))
                  .map(file => (
                    <div
                      key={file.path}
                      className={`file-item ${selectedFile?.path === file.path ? 'active' : ''}`}
                      onClick={() => setSelectedFile(file)}
                    >
                      <FaFile />
                      <span>{file.name}</span>
                      <button
                        className="delete-file-btn"
                        onClick={(e) => handleDeleteFile(e, file)}
                        title="Delete file"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;


import React, { useRef, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { useTheme } from '../context/ThemeContext';
import { useProject } from '../context/ProjectContext';
import '../styles/CodeEditor.css';

const CodeEditor = () => {
  const { theme } = useTheme();
  const { selectedFile, updateFile } = useProject();
  const editorRef = useRef(null);

  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;
    
    // Configure Monaco Editor
    monaco.editor.defineTheme('custom-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [],
      colors: {
        'editor.background': '#1a1a1a',
        'editor.foreground': '#ffffff'
      }
    });

    monaco.editor.defineTheme('custom-light', {
      base: 'vs',
      inherit: true,
      rules: [],
      colors: {
        'editor.background': '#ffffff',
        'editor.foreground': '#212529'
      }
    });
  };

  const handleChange = (value) => {
    if (selectedFile && value !== undefined) {
      updateFile(selectedFile.path, value);
    }
  };

  const getLanguage = (fileName) => {
    const ext = fileName.split('.').pop();
    const languageMap = {
      'js': 'javascript',
      'jsx': 'javascript',
      'ts': 'typescript',
      'tsx': 'typescript',
      'json': 'json',
      'css': 'css',
      'html': 'html',
      'md': 'markdown'
    };
    return languageMap[ext] || 'javascript';
  };

  if (!selectedFile) {
    return (
      <div className="editor-placeholder">
        <p>Select a file to start editing</p>
      </div>
    );
  }

  return (
    <div className="code-editor">
      <div className="editor-tab">
        <span className="editor-tab-name">{selectedFile.name}</span>
      </div>
      <Editor
        height="100%"
        language={getLanguage(selectedFile.name)}
        value={selectedFile.content}
        onChange={handleChange}
        onMount={handleEditorDidMount}
        theme={theme === 'dark' ? 'custom-dark' : 'custom-light'}
        options={{
          fontSize: 14,
          minimap: { enabled: true },
          scrollBeyondLastLine: false,
          automaticLayout: true,
          wordWrap: 'on'
        }}
      />
    </div>
  );
};

export default CodeEditor;


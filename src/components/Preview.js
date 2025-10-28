import React, { useMemo } from 'react';
import { SandpackProvider, SandpackPreview } from '@codesandbox/sandpack-react';
import { useTheme } from '../context/ThemeContext';
import { useProject } from '../context/ProjectContext';
import '../styles/Preview.css';

const Preview = () => {
  const { theme } = useTheme();
  const { files, currentProject, previewEntryPath } = useProject();

  const sandpackFiles = useMemo(() => {
    const fileObject = {};
    
    // Add all user files
    files.forEach(file => {
      fileObject[file.path] = {
        code: file.content
      };
    });

    // Add index.html if it doesn't exist
    if (!fileObject['/index.html']) {
      fileObject['/index.html'] = {
        code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${currentProject?.name || 'React App'}</title>
</head>
<body>
  <div id="root"></div>
</body>
</html>`,
        hidden: true
      };
    }

    // Add package.json if it doesn't exist
    if (!fileObject['/package.json']) {
      fileObject['/package.json'] = {
        code: JSON.stringify({
          name: currentProject?.name || 'react-app',
          version: '1.0.0',
          main: '/index.js',
          dependencies: {
            react: '^18.2.0',
            'react-dom': '^18.2.0'
          }
        }, null, 2),
        hidden: true
      };
    }

    // Determine entry file to render: selected preview file > src/App.js > App.js
    const hasSrcApp = !!fileObject['/src/App.js'];
    const hasRootApp = !!fileObject['/App.js'];
    const entryPath = previewEntryPath || (hasSrcApp ? '/src/App.js' : (hasRootApp ? '/App.js' : '/src/App.js'));

    // Always provide an index.js that points to entry file
    fileObject['/index.js'] = {
      code: `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './${entryPath.replace(/^\//, '').replace(/\.jsx?$/,'').replace(/\.tsx?$/,'')}';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`,
      hidden: true
    };

    return fileObject;
  }, [files, currentProject, previewEntryPath]);

  return (
    <div className="preview">
      <div className="preview-header">
        <h3>Live Preview{previewEntryPath ? ` • ${previewEntryPath.replace(/^\//,'')}` : ''}</h3>
      </div>
      <div className="preview-content">
        <SandpackProvider
          key={previewEntryPath || 'default'}
          template="react"
          theme={theme === 'dark' ? 'dark' : 'light'}
          files={sandpackFiles}
          options={{ bundlerURL: undefined }}
        >
          <SandpackPreview showOpenInCodeSandbox={true} showRefreshButton={true} />
        </SandpackProvider>
      </div>
    </div>
  );
};

export default Preview;


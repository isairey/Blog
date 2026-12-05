
import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';

// Global styles
import './styles/index.css';

/**
 * Application entry point
 *
 * Initializes the React application and mounts
 * the root App component into the DOM.
 */

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error(
    'No se encontró el elemento root en index.html.',
  );
}

const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

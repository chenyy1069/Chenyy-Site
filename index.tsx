import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Self-hosted fonts: Google Fonts is unreliable from mainland China.
import '@fontsource-variable/fraunces/standard.css';
import '@fontsource/caveat/latin-500.css';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/dm-sans/latin-700.css';
import '@fontsource/dm-mono/latin-400.css';
import '@fontsource/dm-mono/latin-500.css';
import './styles.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// For whoever opens DevTools.
const WORDMARK = 'font: 700 28px "DM Sans", sans-serif;';
console.log('%cchenyy%c.%ccc', WORDMARK, `${WORDMARK} color: #e04224;`, WORDMARK);
console.log('%cgithub.com/chenyy1069', 'font-family: monospace; color: #8a8a80;');

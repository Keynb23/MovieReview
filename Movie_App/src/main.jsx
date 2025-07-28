// src/main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css'; // Your global CSS for themes and other styles
import './App.css'; // Your App-specific CSS
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary'; // Import the new ErrorBoundary component

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Wrap your App component with the ErrorBoundary */}
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
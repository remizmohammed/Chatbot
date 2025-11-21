import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/App.css'; // Ensure this path matches your CSS file
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
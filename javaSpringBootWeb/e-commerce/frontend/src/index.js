import React from 'react';
import ReactDOM from 'react-dom/client'; // Correct import for React 18
import { BrowserRouter } from 'react-router-dom';
import App from './App';
// import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min'; 
// import './assets/js/script.js';
import './assets/js/bootstrap.bundle.min';
import './assets/js/jquery-2.0.0.min';
const root = ReactDOM.createRoot(document.getElementById('root')); // Create a root
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

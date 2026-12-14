import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import '../styles.css';
import './react-bits.css';

const page = document.body.dataset.page || 'home';
createRoot(document.getElementById('root')).render(<App page={page} />);

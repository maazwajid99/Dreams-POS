import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import '../public/assets/css/bootstrap.min.css'; // Importing global CSS
import 'jquery'; // Importing JS libraries
import '../public/assets/js/bootstrap-bundle-min.js'
import '../public/assets/css/style.css';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

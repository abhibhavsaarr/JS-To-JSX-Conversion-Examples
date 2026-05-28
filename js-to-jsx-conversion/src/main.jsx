import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
/* Best practice
Global libraries

Put in:

main.jsx

Examples:

Bootstrap
global CSS
providers
routers*/
//Note- ** this is Vite React**
//Use ✅ PascalCase for component filenames. in Vite React
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

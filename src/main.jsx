import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import initializeAxios from "./apis/axios";
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'

initializeAxios();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './i18n'
import App from './App.jsx'
import { ensureSeedUsers } from './services/authService'
import { ensureSeedArticles } from './services/articleService'
import { useThemeStore } from './store/themeStore'

// Demo accounts (admin@academy.com / admin123, etc.) for first-time visitors
ensureSeedUsers()
ensureSeedArticles()

// Apply theme before paint when possible
const t = useThemeStore.getState().theme
document.documentElement.classList.toggle('dark', t === 'dark')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@progress/kendo-theme-bootstrap/dist/all.css';
import './styles/global.css';
import { CoursesProvider } from './features/courses/context/CoursesProvider.jsx';
import App from './App.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CoursesProvider>
      <App />
    </CoursesProvider>
  </StrictMode>,
)

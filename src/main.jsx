import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ReactLenis from 'lenis/react'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ReactLenis root options={{ smoothWheel: true, duration: 1.5 }}>
      <App />
    </ReactLenis>
  </StrictMode>,
)

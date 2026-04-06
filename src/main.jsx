import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Heading from './components/Heading.jsx'
import Axios from './pages/Axios.jsx'
import Computers from './pages/Computers.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <Computers/>
  </StrictMode>,
)

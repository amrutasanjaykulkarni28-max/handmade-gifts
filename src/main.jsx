import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import Navbar from './components/Navbar.jsx'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import Footer from './components/Footer.jsx'
import './styles/global.css'
import './styles/responsive.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
   <Navbar />
   <App />
   <Footer />
   </BrowserRouter>
  </StrictMode>,
)

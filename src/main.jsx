import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Encabezado from './Encabezado.jsx'
import Footer from './Footer.jsx'
import Informacion from './Informacion.jsx'
import Pasatiempos from './Pasatiempos.jsx'
import './Background.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <Encabezado />
    <Informacion />
    <Pasatiempos />
    <Footer />
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar.jsx'
import InfoPage from './Components/InfoPage.jsx'
import Footer from './Components/Footer.jsx'
// import Projects from './Components/Projects.jsx'
// import Hero from './Components/Hero.jsx'
// import Contact from './Components/Contact.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<App/>}/>
      <Route path='/footer' element={<Footer/>}/>
      <Route path="/info" element={<InfoPage />} />
      {/* <Route path="/contact" element={<Contact />} /> */}
    </Routes>
    <Footer/>

    </BrowserRouter>
  </StrictMode>,
)

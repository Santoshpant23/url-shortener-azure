import { BrowserRouter, Route, Routes } from "react-router-dom"
import NavBar from "./routes/NavBar"
import Footer from "./routes/Footer"
import HomePage from "./routes/HomePage"
import About from "./routes/About"
import Contact from "./routes/Contact"


function App() {
  

  return (
   <BrowserRouter>
   <NavBar/>
   <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
   </Routes>
   <Footer/>
   </BrowserRouter>
  )
}

export default App

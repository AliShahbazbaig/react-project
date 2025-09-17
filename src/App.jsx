import React,{useState} from 'react'
import {BrowserRouter, Routes, Route} from 'react-router'
import Home from './pages/Home.jsx'
import MovieDetails from './pages/MovieDetail.jsx'
import Footer from './components/Footer'
import Header from './components/Header'
import './index.css'


function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleMode = () => setDarkMode(prev => !prev);

  return (
    <div className={darkMode ? 'dark' : 'light'}>
    <BrowserRouter>
      <Header darkMode={darkMode} toggleMode={toggleMode} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies/:id" element={<MovieDetails />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
      <Footer />
    </BrowserRouter>
    </div>
  )
}

export default App

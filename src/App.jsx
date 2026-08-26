import { useState } from 'react'
import './App.css'
import MovieCard from './components/MovieCard'
import Home from './pages/Home'
import {Routes, Route} from 'react-router-dom'
import Favorites from './pages/Favorites'

// if else -->  {condition ? (if) : (else)}

function App() {
  const movieNumber = 1;

  return (
    <main className='main-content'>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </main>
  )
}

export default App;
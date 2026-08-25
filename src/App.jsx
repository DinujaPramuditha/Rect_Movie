import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import MovieCard from './components/MovieCard'
import Home from './pages/Home'

// if else -->  {condition ? (if) : (else)}

function App() {
  const movieNumber = 1;

  return (
    <>
     <Home />
    </>
  )
}

export default App;
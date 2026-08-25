import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import MovieCard from './components/MovieCard'

// if else -->  {condition ? (if) : (else)}

function App() {
  const movieNumber = 1;

  return (
    <>
      {movieNumber === 1 ? (
        <MovieCard movie={{title: "Inception", release_date: "2014"}}/>
      ): <MovieCard movie={{title: "Tenet", release_date: "2016"}}/>}
      
    </>
  )
}

export default App;

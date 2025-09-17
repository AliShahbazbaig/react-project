import React from 'react'
import { Link } from 'react-router'
import MovieDetail from './MovieDetail'
import movies from '../data/movies'
import MovieList from '../components/MovieList'
import SearchBar from '../components/SearchBar'
import './Home.css'

function Home() {


  return (
    <>
      <div className="home-container">
        <SearchBar movies={movies}/>
        <MovieList movies={movies}/>
      </div>
    </>

  )
}

export default Home

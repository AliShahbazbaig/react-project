import React from 'react'
import { Link } from 'react-router'
import './MovieList.css'

function MovieList({movies}) {
  return (
    <ul>
        {movies.map(movie=>(
            <li key={movie.id}>
                <Link to={`/movies/${movie.id}`} >
                <h3>{movie.title}</h3>
                <img className='Listimg' src={movie.poster} alt={movie.title} loading='lazy'/>
                <div className='details'>
                  <span>Genere: {movie.genre} |</span>
                  <span> Year: {movie.year} |</span>
                  <span>| Rating: {movie.rating}</span>
                  </div>
                </Link>
            </li>
        ))}
    </ul>
  )
}

export default MovieList

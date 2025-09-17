import React from 'react'
import { useParams } from 'react-router'
import movies from '../data/movies'
import { Link } from 'react-router'
import './MovieDetail.css'

function MovieDetail() {
    const {id}=useParams();
    let suggestions
  return (
    <>
    <div className="movie-detail-container">
        {movies.filter(movie=>movie.id===parseInt(id)).map(movie=>(
          <div key={movie.id} className="movie-detail-main" >
            <h2>{movie.title}</h2>
            <img src={movie.poster} alt={movie.title} />
            <div className="info">
              <p>Genre: <span>{movie.genre}</span></p>
              <p>Year: <span>{movie.year}</span></p>
              <p>Rating: <span>{movie.rating}</span></p>
            </div>
            <p className="description">Description: {movie.description}</p>
            <b>{(suggestions = movie.genre)} Suggestions:</b>
          </div>
        ))
        }

        <div className="suggestions-list">
        {movies.filter(movie=>movie.genre===suggestions && movie.id!==parseInt(id)).map(movie=>(
          <div className="suggestion-card" key={movie.id} >
            <Link to={`/movies/${movie.id}`} >
                <h3>{movie.title}</h3>
                <img src={movie.poster} alt={movie.title} width='80'/>
                <div className='info'>
                <p>Genere: {movie.genre} </p>
                <span className="separator">|</span>
                <p>Year: {movie.year}</p>
                <span className="separator">|</span>
                <p>Rating: {movie.rating}</p>
                </div>
                </Link>
                
            </div>
        ))}
        </div>
    </div>
    </>
  )
}

export default MovieDetail

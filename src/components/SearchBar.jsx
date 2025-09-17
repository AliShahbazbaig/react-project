import React from 'react'
import {useState,useMemo,useEffect} from 'react'
import './SearchBar.css'


function SearchBar({movies}) {
    const [loading,setloading]=useState('')
    const [searchMovie,setsearchMovie]=useState("")

    useEffect(()=>{
        if(searchMovie===""){
            setloading(false)
            return;
        }
        setloading(true);
        const timer=setTimeout(() => {
            setloading(false)
        }, 2000);
        return ()=>clearTimeout(timer)
    },[searchMovie])

    const filteredMovies = useMemo(() => {
    return movies.filter((movie) =>
        movie.title.toLowerCase().includes(searchMovie) ||
        movie.genre.toLowerCase().includes(searchMovie) ||
        movie.year.toString().includes(searchMovie) 
    );
  }, [searchMovie, movies]);

  return (
    <div className="search-container">
        <input
            type="text"
            placeholder='Search Movie'
            value={searchMovie}
            onChange={(e)=>setsearchMovie(e.target.value)}
        />
        {loading && <p>Loading...</p>}
        <ul>
            {searchMovie !=="" && filteredMovies.map(movie=>(
                    <li key={movie.id}>
                        <img className='imgsearch' src={movie.poster} width='30' height='45' loading='lazy' />
                        <span className='title'>{movie.title}</span>
                    </li>
                ))
            }
        </ul>
    </div>
  )
}

export default SearchBar

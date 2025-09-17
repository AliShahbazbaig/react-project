import React from 'react'
import { Link } from 'react-router'
import './Header.css'

function Header({id,darkMode, toggleMode}) {

  return (
    <>
    <header>
        <h1>Movie Bundles</h1>
        <nav>
            <Link to="/">Home</Link>
            {id && <Link to={`/movies/${id}`}>Movie {id}</Link>}
            <button onClick={toggleMode}>
              {darkMode ? 'Light Mode' : 'Dark Mode'}
            </button>
        </nav>
    </header>
    </>
  )
}

export default Header

import React from 'react'
import './Header.css'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className='site-header'>
      <div className='header-inner'>

        <div className='logo-mark'>
          <span className='logo-icon'>✦</span>
          <span className='logo-text'>MEDUSA</span>
        </div>

        <nav className='header-nav'>
          <Link to="/read" className='nav-link'>Home</Link>
          <a href='#' className='nav-link'>About</a>
        </nav>
        <Link to="/"><button className='signin-btn'>Sign In</button></Link>
        <button className='mobile-menu-btn' aria-label='Menu'>
          <span /><span /><span />
        </button>

      </div>
    </header>
  )
}

export default Header
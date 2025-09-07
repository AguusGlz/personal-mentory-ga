import React, { useState } from 'react'
import './Header.css'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <a href="#home" className="logo-link">
              <div className="logo-circle">
                <span>AG</span>
              </div>
              <span className="logo-text">Agustín Galarza</span>
            </a>
          </div>
          
          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <ul className="nav-list">
              <li><a href="#home" onClick={() => setIsMenuOpen(false)}>Inicio</a></li>
              <li><a href="#sobre-mi" onClick={() => setIsMenuOpen(false)}>Sobre Mí</a></li>
              <li><a href="#servicios" onClick={() => setIsMenuOpen(false)}>Planes</a></li>
              <li><a href="#reservas" onClick={() => setIsMenuOpen(false)}>Reservar</a></li>
            </ul>
          </nav>
          
          <button className="menu-toggle" onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header

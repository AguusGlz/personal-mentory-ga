import React from 'react'
import { FaRocket, FaUserTie, FaChartLine } from 'react-icons/fa'
import profileImage from '../assets/Meli.jpg'
import './Hero.css'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              Mentorías IT Especializadas
            </div>
            <h1 className="hero-title">
              Acelera tu <span className="highlight">Carrera en IT</span> con Orientación Experta
            </h1>
            <p className="hero-subtitle">
              Obtén mentoría personalizada de un profesional experimentado con +5 años trabajando como desarrollador. 
              Acelera tu crecimiento profesional con orientación individual adaptada a tus objetivos.
            </p>
            <div className="hero-buttons">
              <a href="#servicios" className="btn btn-primary btn-large">
                💼 Ver Planes de Mentoría
              </a>
              <a href="#reservas" className="btn btn-secondary btn-large">
                📅 Reservar Consulta
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className="profile-container">
              <img 
                src={profileImage} 
                alt="Agustín Galarza - Mentor IT" 
                className="profile-photo"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

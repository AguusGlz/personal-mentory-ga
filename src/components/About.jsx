import React from 'react'
import './About.css'

const About = () => {
  return (
    <section id="sobre-mi" className="about section">
      <div className="container">
        <h2 className="section-title">¿Por qué elegir mis mentorías?</h2>
        <p className="section-subtitle">
          Mi enfoque se basa en experiencia real y resultados concretos para acelerar tu crecimiento profesional en IT.
        </p>

        <div className="about-content">
          <div className="intro-card">
            <p>
              Durante mis +5 años trabajando como desarrollador en empresas como Mercado Libre, he vivido en primera persona los desafíos 
              del crecimiento profesional en IT. He pasado por entrevistas técnicas complejas, 
              he definido planes de carrera exitosos y he ayudado a otros desarrolladores a 
              alcanzar sus objetivos.
            </p>
            <p>
              Mi enfoque se basa en experiencia real, no en teoría. Te comparto estrategias 
              que funcionan, errores que debes evitar y oportunidades que debes aprovechar 
              para destacar en el competitivo mundo de la tecnología.
            </p>
            <p>
              <strong>Mi objetivo es simple:</strong> ayudarte a acelerar tu carrera profesional 
              compartiendo todo lo que he aprendido en mi trayectoria, para que no tengas que 
              cometer los mismos errores que yo cometí.
            </p>
            <div className="profile-link-container">
              <a 
                href="https://agustin-galarza-cv.netlify.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                📄 Ver Mi CV Completo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
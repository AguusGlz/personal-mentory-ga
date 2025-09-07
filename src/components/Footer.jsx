import React from 'react'
import { FaWhatsapp, FaLinkedin, FaEnvelope, FaHeart, FaRocket } from 'react-icons/fa'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Inicio', href: '#home' },
    { name: 'Sobre Mí', href: '#sobre-mi' },
    { name: 'Planes', href: '#servicios' },
    { name: 'Reservar', href: '#reservas' },
    { name: 'Mi CV', href: 'https://agustin-galarza-cv.netlify.app/', external: true }
  ]

  const services = [
    { name: 'Consulta personalizada', href: '#reservas' },
    { name: 'Plan de Carrera', href: '#servicios' },
    { name: 'Preparación Entrevistas', href: '#servicios' }
  ]

  const socialLinks = [
    {
      name: 'WhatsApp',
      icon: <FaWhatsapp />,
      href: 'https://wa.me/541128180784',
      color: '#25D366'
    },
    {
      name: 'LinkedIn',
      icon: <FaLinkedin />,
      href: 'https://www.linkedin.com/in/agustin-galarza/',
      color: '#0077B5'
    },
    {
      name: 'Email',
      icon: <FaEnvelope />,
      href: 'mailto:agustin.galarza96@gmail.com',
      color: '#EA4335'
    }
  ]

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="brand-logo">
              <div className="logo-circle">
                <span>AG</span>
              </div>
              <div className="brand-text">
                <h3>Agustín Galarza</h3>
                <p>Mentorías IT</p>
              </div>
            </div>
            <p className="brand-description">
              Acelera tu carrera en IT con mentorías personalizadas. 
              5+ años de experiencia en trabajando como desarrollador en empresas como Mercado Libre ayudando a 
              profesionales a alcanzar sus objetivos.
            </p>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  style={{ '--social-color': social.color }}
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-links">
            <div className="links-column">
              <h4>Navegación</h4>
              <ul>
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="links-column">
              <h4>Servicios</h4>
              <ul>
                {services.map((service, index) => (
                  <li key={index}>
                    <a href={service.href}>{service.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="links-column">
              <h4>Contacto</h4>
              <ul>
                <li>
                  <a href="https://wa.me/541128180784" target="_blank" rel="noopener noreferrer">
                    +54 11 2818-0784
                  </a>
                </li>
                <li>
                  <a href="mailto:agustin.galarza96@gmail.com">
                    agustin.galarza96@gmail.com
                  </a>
                </li>
                <li>Buenos Aires, Argentina</li>
                <li>Lun - Vier: 18:00 - 22:00</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-cta">
          <div className="cta-content">
            <FaRocket className="cta-icon" />
            <div className="cta-text">
              <h4>¿Listo para transformar tu carrera?</h4>
              <p>Agenda tu consulta personalizada hoy mismo</p>
            </div>
            <a href="#reservas" className="btn btn-primary">
              Comenzar Ahora
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {currentYear} Agustín Galarza - Mentorías IT. Todos los derechos reservados.
            </p>
            <p className="made-with">
              Hecho con <FaHeart className="heart-icon" /> para acelerar tu carrera en IT
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

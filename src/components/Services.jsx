import React from 'react'
import { FaRoute, FaUserTie, FaLightbulb, FaChartLine, FaCode, FaHandshake } from 'react-icons/fa'
import './Services.css'

const Services = () => {
  const services = [
    {
      icon: <FaRoute />,
      title: "Plan de Carrera Personalizado",
      description: "Diseñamos juntos tu hoja de ruta profesional en IT, definiendo objetivos claros y pasos concretos para alcanzarlos.",
      features: [
        "Análisis de tu perfil actual",
        "Definición de objetivos a corto y largo plazo",
        "Roadmap de tecnologías a aprender",
        "Estrategias de networking y visibilidad"
      ],
      highlight: true
    },
    {
      icon: <FaUserTie />,
      title: "Preparación para Entrevistas",
      description: "Te preparo para destacar en entrevistas técnicas y comportamentales, con práctica real y feedback detallado.",
      features: [
        "Mock interviews técnicas",
        "Preparación de casos de estudio",
        "Técnicas de comunicación efectiva",
        "Negociación salarial"
      ],
      highlight: true
    },
    {
      icon: <FaLightbulb />,
      title: "Mentoría Técnica",
      description: "Orientación en tecnologías específicas, arquitectura de software y mejores prácticas de desarrollo.",
      features: [
        "Code reviews personalizados",
        "Arquitectura de sistemas",
        "Mejores prácticas de desarrollo",
        "Tecnologías emergentes"
      ]
    },
    {
      icon: <FaChartLine />,
      title: "Desarrollo de Liderazgo",
      description: "Te ayudo a desarrollar habilidades de liderazgo técnico y gestión de equipos de desarrollo.",
      features: [
        "Habilidades de comunicación",
        "Gestión de equipos técnicos",
        "Toma de decisiones técnicas",
        "Mentoría de otros desarrolladores"
      ]
    },
    {
      icon: <FaCode />,
      title: "Portfolio y Proyectos",
      description: "Revisión y optimización de tu portfolio, GitHub y proyectos personales para maximizar su impacto.",
      features: [
        "Optimización de GitHub",
        "Proyectos que destacan",
        "Documentación efectiva",
        "Presentación de casos de uso"
      ]
    },
    {
      icon: <FaHandshake />,
      title: "Networking Estratégico",
      description: "Estrategias para construir una red profesional sólida y aprovechar oportunidades en el ecosistema IT.",
      features: [
        "LinkedIn optimization",
        "Participación en comunidades",
        "Eventos y conferencias",
        "Personal branding"
      ]
    }
  ]

  return (
    <section id="servicios" className="services section">
      <div className="container">
        <h2 className="section-title">Servicios de Mentoría</h2>
        <p className="section-subtitle">
          Servicios especializados para acelerar tu crecimiento profesional en IT, 
          con enfoque en lo que realmente importa para tu carrera.
        </p>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className={`service-card card ${service.highlight ? 'featured' : ''}`}>
              {service.highlight && <div className="featured-badge">Especialidad</div>}
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="services-cta">
          <h3>¿No estás seguro qué servicio necesitas?</h3>
          <p>Puedes hablarme al whatsapp y definamos juntos el mejor plan para ti.</p>
          <a href="#contacto" className="btn btn-primary btn-large">
            Consulta Gratuita
          </a>
        </div>
      </div>
    </section>
  )
}

export default Services

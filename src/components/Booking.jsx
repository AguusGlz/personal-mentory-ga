import React, { useEffect, useRef } from 'react'
import { FaCalendarAlt, FaClock, FaVideo, FaCheckCircle } from 'react-icons/fa'
import './Booking.css'

const Booking = () => {
  const calContainerRef = useRef(null)
  const isInitializedRef = useRef(false)

  useEffect(() => {
    // Evitar múltiples inicializaciones
    if (isInitializedRef.current) return

    const initializeCal = () => {
      // Verificar que el contenedor existe
      if (!calContainerRef.current) return

      try {
        // Función de inicialización de Cal.com (inline)
        const calFunction = (function (C, A, L) { 
          let p = function (a, ar) { a.q.push(ar); }; 
          let d = C.document; 
          C.Cal = C.Cal || function () { 
            let cal = C.Cal; 
            let ar = arguments; 
            if (!cal.loaded) { 
              cal.ns = {}; 
              cal.q = cal.q || []; 
              d.head.appendChild(d.createElement("script")).src = A; 
              cal.loaded = true; 
            } 
            if (ar[0] === L) { 
              const api = function () { p(api, arguments); }; 
              const namespace = ar[1]; 
              api.q = api.q || []; 
              if(typeof namespace === "string"){
                cal.ns[namespace] = cal.ns[namespace] || api;
                p(cal.ns[namespace], ar);
                p(cal, ["initNamespace", namespace]);
              } else p(cal, ar); 
              return;
            } 
            p(cal, ar); 
          }; 
        })(window, "https://app.cal.com/embed/embed.js", "init");

        // Inicializar Cal con configuración mejorada
        window.Cal("init", "30min", {
          origin:"https://app.cal.com"
        });

        window.Cal.ns["30min"]("inline", {
          elementOrSelector: calContainerRef.current,
          config: {
            "layout":"month_view",
            "theme":"light"
          },
          calLink: "agustin-galarza-cali/30min",
        });

        window.Cal.ns["30min"]("ui", {
          "theme":"light",
          "hideEventTypeDetails":true,
          "layout":"month_view",
          "styles": {
            "branding": {
              "brandColor": "#2E5A87"
            }
          }
        });

        isInitializedRef.current = true
      } catch (error) {
        console.error('Error initializing Cal.com:', error)
      }
    }

    // Delay para asegurar que el DOM esté completamente listo
    const timer = setTimeout(initializeCal, 300)

    return () => {
      clearTimeout(timer)
    }
  }, [])

  const bookingFeatures = [
    {
      icon: <FaClock />,
      title: "Consulta personalizada",
      description: "1 hora"
    },
    {
      icon: <FaVideo />,
      title: "Sesión Virtual",
      description: "Por Google Meet"
    },
    {
      icon: <FaCheckCircle />,
      title: "Confirmación Inmediata",
      description: "Recibe el enlace al instante"
    }
  ]

  return (
    <section id="reservas" className="booking section">
      <div className="container">
        <h2 className="section-title">Agenda tu Consulta</h2>
        <p className="section-subtitle">
          Reserva una sesión de 1 hora para conocernos y definir cómo puedo ayudarte 
          a acelerar tu carrera en IT.
        </p>

        <div className="booking-content">
          <div className="booking-info">
            <h3>¿Qué incluye la consulta?</h3>
            <ul className="booking-benefits">
              <li>
                <FaCheckCircle className="check-icon" />
                Análisis de tu situación profesional actual
              </li>
              <li>
                <FaCheckCircle className="check-icon" />
                Identificación de oportunidades de crecimiento
              </li>
              <li>
                <FaCheckCircle className="check-icon" />
                Recomendaciones personalizadas
              </li>
              <li>
                <FaCheckCircle className="check-icon" />
                Plan de acción inicial
              </li>
            </ul>

            <div className="booking-features">
              {bookingFeatures.map((feature, index) => (
                <div key={index} className="feature-item">
                  <div className="feature-icon">
                    {feature.icon}
                  </div>
                  <div>
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="booking-calendar">
            <div className="calendar-container">
              <div className="calendar-header">
                <FaCalendarAlt className="calendar-icon" />
                <h3>Selecciona tu horario preferido</h3>
              </div>
              <div 
                ref={calContainerRef}
                className="cal-embed"
                style={{width:'100%', height:'600px', overflow:'auto'}}
              >
                <div className="loading-message">
                  <div className="loading-spinner"></div>
                  <span>Cargando calendario...</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="booking-note">
          <p>
            <strong>Nota:</strong> Después de reservar recibirás un email de confirmación con el enlace de Google Meet. 
            Si tienes alguna pregunta, puedes escribirme por WhatsApp.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Booking
import React, { useEffect } from 'react'
import { FaCheck, FaWhatsapp, FaCalendar, FaUserTie, FaRoute } from 'react-icons/fa'
import './Pricing.css'

const Pricing = () => {
  useEffect(() => {
    // Cargar el script de Cal.com
    const script = document.createElement('script');
    script.innerHTML = `
      (function (C, A, L) { 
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
      
      Cal("init", "30min", {origin:"https://app.cal.com"});
      Cal.ns["30min"]("ui", {"theme":"light","hideEventTypeDetails":false,"layout":"month_view"});
    `;
    document.head.appendChild(script);

    return () => {
      // Cleanup si es necesario
      const existingScript = document.querySelector('script[src="https://app.cal.com/embed/embed.js"]');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  const services = [
    {
      name: "Consulta Inicial",
      price: "Gratis",
      originalPrice: null,
      duration: "mensajes",
      description: "Consultas gratuita para conocernos y definir tus objetivos profesionales",
      features: [
        "Análisis de tu situación actual",
        "Definición de objetivos claros",
        "Recomendaciones iniciales",
        "Plan de acción básico",
        "Sin compromiso",
        "Dudas sobre mi servicio de mentoría"
      ],
      cta: "Contactame por Whatsapp",
      popular: false,
      icon: <FaCalendar />,
      color: "success"
    },
    {
      name: "Plan de Carrera",
      price: "$50.000",
      originalPrice: "$65.000",
      duration: "1 sesion",
      description: "Programa completo para diseñar y ejecutar tu roadmap profesional en IT",
      features: [
        "1 sesión de 60 minutos",
        "Roadmap personalizado detallado",
        "Orientación de carrera profesional y academica",
        "Técnicas para continuar en el camino de constate evolución profesional",
        "Análisis del mercado laboral actual",
        "Estrategia de networking efectiva",

      ],
      cta: "Agenda una consulta",
      popular: true,
      icon: <FaRoute />,
      color: "primary",
      badge: "Más Popular"
    },
    {
      name: "Preparación Entrevistas",
      price: "$65.000",
      originalPrice: "$80.000",
      duration: "1 sesion",
      description: "Preparación para destacar en entrevistas técnicas y comportamentales",
      features: [
        "1 sesión de 60 minutos",
        "Feedback detallado y personalizado",
        "Técnicas de negociación salarial",
        "Conocimiento del mercado laboral",
        "Revisión completa de CV y LinkedIn",
        "Técnicas para continuar en el camino de constate evolución profesional",
        "Banco de preguntas frecuentes"
      ],
      cta: "Agenda una consulta",
      popular: false,
      icon: <FaUserTie />,
      color: "secondary"
    }
  ]

  const faqs = [
    {
      question: "¿Cómo funcionan las sesiones?",
      answer: "Las sesiones son virtuales por Google Meet, duran 60 minutos y se graban para tu referencia. Trabajamos en base a tus objetivos específicos con un plan personalizado."
    },
    {
      question: "¿Qué incluye el soporte por WhatsApp?",
      answer: "Puedes consultarme dudas, compartir oportunidades laborales y recibir feedback rápido entre sesiones. Respondo en máximo 24 horas laborales."
    },
    {
      question: "¿Hay garantía de resultados?",
      answer: "En el plan Premium ofrezco garantía: si no consigues resultados concretos en 3 meses, extendemos el programa sin costo adicional."
    },
    {
      question: "¿Puedo cambiar de plan?",
      answer: "Sí, puedes actualizar tu plan en cualquier momento. El valor pagado se descuenta del nuevo plan elegido."
    }
  ]

  return (
    <section id="servicios" className="services-pricing section">
      <div className="container">
        <h2 className="section-title">Servicios de Mentoría</h2>
        <p className="section-subtitle">
          Planes diseñados para acelerar tu crecimiento profesional en IT. 
          Cada servicio incluye mi compromiso personal con tu éxito.
        </p>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className={`service-card card ${service.popular ? 'popular' : ''} ${service.color}`}>
              {service.badge && <div className="service-badge">{service.badge}</div>}
              
              <div className="service-header">
                <div className="service-icon">
                  {service.icon}
                </div>
                <h3 className="service-name">{service.name}</h3>
                <div className="service-price">
                  {service.originalPrice && (
                    <span className="original-price">{service.originalPrice}</span>
                  )}
                  <span className="current-price">{service.price}</span>
                  <span className="price-duration">{service.duration}</span>
                </div>
                <p className="service-description">{service.description}</p>
              </div>

              <div className="service-features">
                <ul>
                  {service.features.map((feature, idx) => (
                    <li key={idx}>
                      <FaCheck className="check-icon" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="service-cta">
                {service.name === "Plan de Carrera" || service.name === "Preparación Entrevistas" ? (
                  <button 
                    data-cal-link="agustin-galarza-cali/30min"
                    data-cal-namespace="30min"
                    data-cal-config='{"layout":"month_view","theme":"light"}'
                    className={`btn ${service.popular ? 'btn-primary' : 'btn-secondary'} btn-large`}
                  >
                    {service.cta}
                  </button>
                ) : (
                  <a 
                    href={`https://wa.me/5491234567890?text=Hola%20Agustín!%20Me%20interesa%20la%20consulta%20gratuita.%20¿Cuándo%20podríamos%20conversar%20para%20conocernos%20y%20que%20me%20cuentes%20sobre%20tu%20servicio%20de%20mentoría?`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${service.popular ? 'btn-primary' : 'btn-secondary'} btn-large`}
                  >
                    {service.cta}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Pricing
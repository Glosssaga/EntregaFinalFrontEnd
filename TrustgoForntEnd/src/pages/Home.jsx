import { Link } from 'react-router-dom';
import heroImg from '../assets/hero.png';
import servicesImg from '../assets/services.png';
import '../styles/Home.css';

export default function Home() {
  return (
    <div className="home">
      {/* Sección Hero */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content animate-slideUp">
            <h1 className="hero-title">
              Envíos seguros,<br />
              <span className="hero-highlight">entregas confiables</span>
            </h1>
            <p className="hero-subtitle">
              TrustGO es tu aliado en logística y mensajería. Enviamos tus paquetes 
              con seguridad y te ofrecemos rastreo en tiempo real.
            </p>
            <div className="hero-actions">
              <Link to="/envia" className="btn btn-primary btn-lg">
                📦 Enviar Paquete
              </Link>
              <Link to="/rastreo" className="btn btn-outline btn-lg">
                🔍 Rastrear Envío
              </Link>
            </div>
          </div>
          <div className="hero-image animate-fadeIn">
            <img src={heroImg} alt="TrustGO Envíos" />
          </div>
        </div>
      </section>

      {/* Características */}
      <section className="features">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center' }}>¿Por qué TrustGO?</h2>
          <p className="section-subtitle" style={{ textAlign: 'center' }}>
            Ofrecemos un servicio integral de logística pensado para ti
          </p>
          <div className="features-grid">
            {[
              { icono: '🚀', titulo: 'Envíos Rápidos', desc: 'Entregas en tiempo récord con nuestra red de mensajeros profesionales.' },
              { icono: '📡', titulo: 'Rastreo en Tiempo Real', desc: 'Conoce la ubicación exacta de tu paquete en cada momento.' },
              { icono: '🛡️', titulo: 'Seguridad Garantizada', desc: 'Tus envíos están protegidos y asegurados durante todo el trayecto.' },
              { icono: '🌎', titulo: 'Cobertura Nacional', desc: 'Llegamos a todas las ciudades y municipios del país.' },
            ].map((f, i) => (
              <div className="feature-card card" key={i}>
                <span className="feature-icon">{f.icono}</span>
                <h3>{f.titulo}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sección de servicios */}
      <section className="services-preview">
        <div className="container">
          <div className="services-grid">
            <div className="services-text">
              <h2 className="section-title">Logística integral para tu negocio</h2>
              <p className="section-subtitle">
                Desde mensajería express hasta logística empresarial, tenemos la solución que necesitas.
              </p>
              <ul className="services-list">
                <li>✓ Mensajería express mismo día</li>
                <li>✓ Paquetería nacional e internacional</li>
                <li>✓ Logística empresarial a medida</li>
                <li>✓ Rastreo GPS en tiempo real</li>
              </ul>
              <Link to="/servicios" className="btn btn-secondary">
                Ver todos los servicios
              </Link>
            </div>
            <div className="services-image">
              <img src={servicesImg} alt="Servicios TrustGO" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <h2>¿Listo para enviar?</h2>
            <p>Regístrate gratis y comienza a enviar tus paquetes hoy mismo.</p>
            <div className="cta-actions">
              <Link to="/register" className="btn btn-primary btn-lg">
                Crear cuenta gratis
              </Link>
              <Link to="/login" className="btn btn-outline btn-lg" style={{ borderColor: '#fff', color: '#fff' }}>
                Ya tengo cuenta
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

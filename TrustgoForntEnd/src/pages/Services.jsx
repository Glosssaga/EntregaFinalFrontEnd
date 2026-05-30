import { Link } from 'react-router-dom';
import servicesImg from '../assets/services.png';
import '../styles/Services.css';

export default function Services() {
  const servicios = [
    { icono: '🏍️', titulo: 'Mensajería Express', desc: 'Entregas el mismo día en tu ciudad. Ideal para documentos y paquetes urgentes.', items: ['Entrega en menos de 4 horas', 'Rastreo en tiempo real', 'Confirmación de entrega'] },
    { icono: '📦', titulo: 'Paquetería Nacional', desc: 'Envíos a cualquier ciudad del país con cobertura total y precios competitivos.', items: ['Cobertura en todo el país', 'Seguro incluido', 'Múltiples puntos de recolección'] },
    { icono: '🏢', titulo: 'Logística Empresarial', desc: 'Soluciones a medida para empresas con alto volumen de envíos.', items: ['Tarifas corporativas', 'Recolección programada', 'Reportes y facturación'] },
    { icono: '📡', titulo: 'Rastreo GPS', desc: 'Tecnología avanzada para conocer la ubicación de tus envíos en todo momento.', items: ['Actualización en tiempo real', 'Notificaciones automáticas', 'Historial completo'] },
  ];

  return (
    <div className="services-page">
      {/* Hero */}
      <section className="services-hero">
        <div className="container">
          <div className="services-hero-grid">
            <div className="services-hero-text">
              <h1>Nuestros Servicios</h1>
              <p>Soluciones de logística diseñadas para tus necesidades. Desde envíos express hasta logística empresarial.</p>
            </div>
            <div className="services-hero-img">
              <img src={servicesImg} alt="Servicios TrustGO" />
            </div>
          </div>
        </div>
      </section>

      {/* Tarjetas de servicios */}
      <section className="services-cards-section">
        <div className="container">
          <div className="services-cards-grid">
            {servicios.map((s, i) => (
              <div className="service-card card" key={i}>
                <span className="service-icon">{s.icono}</span>
                <h3>{s.titulo}</h3>
                <p>{s.desc}</p>
                <ul>{s.items.map((item, j) => <li key={j}>✓ {item}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>¿Listo para enviar?</h2>
          <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>Regístrate y accede a todos nuestros servicios</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-primary btn-lg">Crear Cuenta</Link>
            <Link to="/envia" className="btn btn-outline btn-lg">Enviar Paquete</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

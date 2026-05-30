import { Link } from 'react-router-dom';
import '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Marca */}
          <div className="footer-brand">
            <h3 className="footer-logo">Trust<span>GO</span></h3>
            <p className="footer-desc">
              Tu socio confiable en logística y mensajería. Envíos seguros con rastreo en tiempo real.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div className="footer-section">
            <h4>Enlaces</h4>
            <Link to="/">Inicio</Link>
            <Link to="/servicios">Servicios</Link>
            <Link to="/rastreo">Rastreo</Link>
            <Link to="/contacto">Contacto</Link>
          </div>

          {/* Servicios */}
          <div className="footer-section">
            <h4>Servicios</h4>
            <span>Mensajería Express</span>
            <span>Paquetería Nacional</span>
            <span>Logística Empresarial</span>
            <span>Rastreo GPS</span>
          </div>

          {/* Contacto */}
          <div className="footer-section">
            <h4>Contacto</h4>
            <span>📞 (604) 123-4567</span>
            <span>✉️ info@trustgo.com</span>
            <span>📍 Medellín, Colombia</span>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} TrustGO. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

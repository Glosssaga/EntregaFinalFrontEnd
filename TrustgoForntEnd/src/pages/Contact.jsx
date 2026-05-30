import { useState } from 'react';
import '../styles/Contact.css';

export default function Contact() {
  const [formulario, setFormulario] = useState({ nombre: '', email: '', asunto: '', mensaje: '' });
  const [enviado, setEnviado] = useState(false);

  const manejar = (e) => setFormulario({ ...formulario, [e.target.name]: e.target.value });

  const enviar = (e) => {
    e.preventDefault();
    setEnviado(true);
    setFormulario({ nombre: '', email: '', asunto: '', mensaje: '' });
    setTimeout(() => setEnviado(false), 4000);
  };

  return (
    <div className="contact-page">
      <div className="container">
        <div className="contact-header">
          <h1>📬 Contáctanos</h1>
          <p>¿Tienes preguntas? Estamos aquí para ayudarte</p>
        </div>

        <div className="contact-grid">
          {/* Formulario */}
          <div className="contact-form-side card">
            <h2>Envíanos un mensaje</h2>
            {enviado && <div className="alert alert-success">¡Mensaje enviado correctamente! Te responderemos pronto.</div>}
            <form onSubmit={enviar}>
              <div className="form-group"><label className="form-label">Nombre</label><input className="form-input" name="nombre" value={formulario.nombre} onChange={manejar} placeholder="Tu nombre completo" required /></div>
              <div className="form-group"><label className="form-label">Correo Electrónico</label><input className="form-input" name="email" type="email" value={formulario.email} onChange={manejar} placeholder="tu@email.com" required /></div>
              <div className="form-group"><label className="form-label">Asunto</label><input className="form-input" name="asunto" value={formulario.asunto} onChange={manejar} placeholder="¿En qué podemos ayudarte?" required /></div>
              <div className="form-group"><label className="form-label">Mensaje</label><textarea className="form-textarea" name="mensaje" value={formulario.mensaje} onChange={manejar} placeholder="Escribe tu mensaje aquí..." required></textarea></div>
              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>Enviar Mensaje</button>
            </form>
          </div>

          {/* Información de contacto */}
          <div className="contact-info-side">
            <div className="contact-info-card card">
              <span className="contact-info-icon">📞</span>
              <h3>Teléfono</h3>
              <p>(604) 123-4567</p>
              <p>Lunes a Viernes, 8:00 AM - 6:00 PM</p>
            </div>
            <div className="contact-info-card card">
              <span className="contact-info-icon">✉️</span>
              <h3>Correo Electrónico</h3>
              <p>info@trustgo.com</p>
              <p>soporte@trustgo.com</p>
            </div>
            <div className="contact-info-card card">
              <span className="contact-info-icon">📍</span>
              <h3>Dirección</h3>
              <p>Calle 50 #45-12, Medellín</p>
              <p>Antioquia, Colombia</p>
            </div>
            <div className="contact-info-card card">
              <span className="contact-info-icon">🕐</span>
              <h3>Horario de Atención</h3>
              <p>Lunes a Viernes: 8:00 AM - 6:00 PM</p>
              <p>Sábados: 9:00 AM - 1:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

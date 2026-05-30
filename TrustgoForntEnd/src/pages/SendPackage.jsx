import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import '../styles/SendPackage.css';

export default function SendPackage() {
  const { user } = useAuth();
  const [paso, setPaso] = useState(1);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const [envioCreado, setEnvioCreado] = useState(null);

  const [form, setForm] = useState({
    descripcionPaquete: '',
    pesoPaquete: '',
    direccionRecogida: '',
    ciudadRecogida: '',
    telefonoRecogida: '',
    nombreDestinatario: '',
    telefonoDestinatario: '',
    direccionDestino: '',
    ciudadDestino: '',
  });

  const actualizar = (campo, valor) => {
    setForm({ ...form, [campo]: valor });
    setError('');
  };

  const validarPaso = () => {
    switch (paso) {
      case 1:
        if (!form.descripcionPaquete.trim()) { setError('La descripcion del paquete es obligatoria'); return false; }
        if (!form.pesoPaquete.trim()) { setError('El peso del paquete es obligatorio'); return false; }
        return true;
      case 2:
        if (!form.direccionRecogida.trim()) { setError('La direccion de recogida es obligatoria'); return false; }
        if (!form.ciudadRecogida.trim()) { setError('La ciudad de recogida es obligatoria'); return false; }
        if (!form.telefonoRecogida.trim()) { setError('El telefono de contacto es obligatorio'); return false; }
        return true;
      case 3:
        if (!form.nombreDestinatario.trim()) { setError('El nombre del destinatario es obligatorio'); return false; }
        if (!form.telefonoDestinatario.trim()) { setError('El telefono del destinatario es obligatorio'); return false; }
        if (!form.direccionDestino.trim()) { setError('La direccion de destino es obligatoria'); return false; }
        if (!form.ciudadDestino.trim()) { setError('La ciudad de destino es obligatoria'); return false; }
        return true;
      default: return true;
    }
  };

  const siguiente = () => {
    if (validarPaso()) setPaso(paso + 1);
  };

  const enviar = async () => {
    if (!validarPaso()) return;
    setCargando(true);
    setError('');
    try {
      const datos = { ...form, idCliente: user.id };
      const resultado = await api.createEnvio(datos);
      setEnvioCreado(resultado);
      setPaso(5);
    } catch (err) {
      setError(err.message || 'Error al crear el envio');
    }
    setCargando(false);
  };

  const reiniciar = () => {
    setPaso(1);
    setForm({
      descripcionPaquete: '', pesoPaquete: '',
      direccionRecogida: '', ciudadRecogida: '', telefonoRecogida: '',
      nombreDestinatario: '', telefonoDestinatario: '',
      direccionDestino: '', ciudadDestino: '',
    });
    setEnvioCreado(null);
    setError('');
  };

  const copiarRastreo = () => {
    if (envioCreado?.numeroRastreo) {
      navigator.clipboard.writeText(envioCreado.numeroRastreo);
    }
  };

  return (
    <div className="send-package">
      <div className="send-container animate-fadeIn">
        <h1>📦 Enviar Paquete</h1>
        <p className="send-subtitle">Completa los datos para registrar tu envio</p>

        <div className="progress-bar">
          <div className={`progress-step ${paso >= 1 ? 'active' : ''}`}><span>1</span><p>Paquete</p></div>
          <div className="progress-line"><div className={paso >= 2 ? 'filled' : ''}></div></div>
          <div className={`progress-step ${paso >= 2 ? 'active' : ''}`}><span>2</span><p>Recogida</p></div>
          <div className="progress-line"><div className={paso >= 3 ? 'filled' : ''}></div></div>
          <div className={`progress-step ${paso >= 3 ? 'active' : ''}`}><span>3</span><p>Destino</p></div>
          <div className="progress-line"><div className={paso >= 4 ? 'filled' : ''}></div></div>
          <div className={`progress-step ${paso >= 4 ? 'active' : ''}`}><span>4</span><p>Confirmar</p></div>
          <div className="progress-line"><div className={paso >= 5 ? 'filled' : ''}></div></div>
          <div className={`progress-step ${paso >= 5 ? 'active' : ''}`}><span>✓</span><p>Listo</p></div>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        {paso === 1 && (
          <div className="card send-form">
            <h2>Informacion del Paquete</h2>
            <div className="form-group">
              <label className="form-label">Descripcion del contenido *</label>
              <input className="form-input" value={form.descripcionPaquete} onChange={e => actualizar('descripcionPaquete', e.target.value)} placeholder="Ej: Documentos legales, ropa, electrodomesticos..." />
            </div>
            <div className="form-group">
              <label className="form-label">Peso aproximado *</label>
              <input className="form-input" value={form.pesoPaquete} onChange={e => actualizar('pesoPaquete', e.target.value)} placeholder="Ej: 2.5 kg" />
            </div>
            <button className="btn btn-primary btn-lg" onClick={siguiente}>Siguiente →</button>
          </div>
        )}

        {paso === 2 && (
          <div className="card send-form">
            <h2>Direccion de Recogida</h2>
            <p style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>¿Donde recogemos el paquete?</p>
            <div className="form-group">
              <label className="form-label">Direccion completa *</label>
              <input className="form-input" value={form.direccionRecogida} onChange={e => actualizar('direccionRecogida', e.target.value)} placeholder="Ej: Calle 50 #30-15, Barrio Centro" />
            </div>
            <div className="form-group">
              <label className="form-label">Ciudad *</label>
              <input className="form-input" value={form.ciudadRecogida} onChange={e => actualizar('ciudadRecogida', e.target.value)} placeholder="Ej: Medellin" />
            </div>
            <div className="form-group">
              <label className="form-label">Telefono de contacto *</label>
              <input className="form-input" value={form.telefonoRecogida} onChange={e => actualizar('telefonoRecogida', e.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="Ej: 3001234567" />
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn btn-outline btn-lg" onClick={() => setPaso(1)}>← Atras</button>
              <button className="btn btn-primary btn-lg" onClick={siguiente}>Siguiente →</button>
            </div>
          </div>
        )}

        {paso === 3 && (
          <div className="card send-form">
            <h2>Datos del Destinatario</h2>
            <p style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>¿A quien le entregamos el paquete?</p>
            <div className="form-group">
              <label className="form-label">Nombre completo del destinatario *</label>
              <input className="form-input" value={form.nombreDestinatario} onChange={e => actualizar('nombreDestinatario', e.target.value)} placeholder="Ej: Carlos Ramirez" />
            </div>
            <div className="form-group">
              <label className="form-label">Telefono del destinatario *</label>
              <input className="form-input" value={form.telefonoDestinatario} onChange={e => actualizar('telefonoDestinatario', e.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="Ej: 3109876543" />
            </div>
            <div className="form-group">
              <label className="form-label">Direccion de entrega *</label>
              <input className="form-input" value={form.direccionDestino} onChange={e => actualizar('direccionDestino', e.target.value)} placeholder="Ej: Carrera 70 #45-20" />
            </div>
            <div className="form-group">
              <label className="form-label">Ciudad de destino *</label>
              <input className="form-input" value={form.ciudadDestino} onChange={e => actualizar('ciudadDestino', e.target.value)} placeholder="Ej: Bogota" />
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn btn-outline btn-lg" onClick={() => setPaso(2)}>← Atras</button>
              <button className="btn btn-primary btn-lg" onClick={siguiente}>Siguiente →</button>
            </div>
          </div>
        )}

        {paso === 4 && (
          <div className="card send-form">
            <h2>Confirmar Envio</h2>
            <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>Revisa que toda la informacion sea correcta antes de confirmar</p>
            
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              <div style={{ background: 'var(--bg-light, #f8f9fa)', padding: '1rem', borderRadius: '8px' }}>
                <h3 style={{ fontSize: '0.9rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>📦 Paquete</h3>
                <p><strong>Contenido:</strong> {form.descripcionPaquete}</p>
                <p><strong>Peso:</strong> {form.pesoPaquete}</p>
              </div>
              <div style={{ background: 'var(--bg-light, #f8f9fa)', padding: '1rem', borderRadius: '8px' }}>
                <h3 style={{ fontSize: '0.9rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>📍 Recogida</h3>
                <p><strong>Direccion:</strong> {form.direccionRecogida}</p>
                <p><strong>Ciudad:</strong> {form.ciudadRecogida}</p>
                <p><strong>Telefono:</strong> {form.telefonoRecogida}</p>
              </div>
              <div style={{ background: 'var(--bg-light, #f8f9fa)', padding: '1rem', borderRadius: '8px' }}>
                <h3 style={{ fontSize: '0.9rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>🏠 Destino</h3>
                <p><strong>Destinatario:</strong> {form.nombreDestinatario}</p>
                <p><strong>Telefono:</strong> {form.telefonoDestinatario}</p>
                <p><strong>Direccion:</strong> {form.direccionDestino}</p>
                <p><strong>Ciudad:</strong> {form.ciudadDestino}</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <button className="btn btn-outline btn-lg" onClick={() => setPaso(3)}>← Atras</button>
              <button className="btn btn-primary btn-lg" onClick={enviar} disabled={cargando}>
                {cargando ? 'Procesando...' : 'Confirmar Envio'}
              </button>
            </div>
          </div>
        )}

        {paso === 5 && envioCreado && (
          <div className="card send-form" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
            <h2>¡Envio Registrado!</h2>
            <p style={{ color: 'var(--text-light)', margin: '0.5rem 0' }}>Tu paquete ha sido registrado exitosamente</p>
            
            <div style={{ background: 'var(--bg-light, #f8f9fa)', padding: '1.5rem', borderRadius: '12px', margin: '1.5rem 0' }}>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Tu numero de rastreo es:</p>
              <p style={{ fontSize: '1.8rem', fontWeight: '700', color: 'var(--primary)', letterSpacing: '2px', margin: '0.5rem 0' }}>
                {envioCreado.numeroRastreo}
              </p>
              <button className="btn btn-outline" onClick={copiarRastreo} style={{ marginTop: '0.5rem' }}>
                📋 Copiar numero
              </button>
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
              Destino: <strong>{envioCreado.ciudadDestino}</strong> — Estado: <strong>{envioCreado.estado}</strong>
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
              Entrega estimada: <strong>{envioCreado.fechaEstimada}</strong>
            </p>

            <button className="btn btn-primary btn-lg" onClick={reiniciar} style={{ marginTop: '1.5rem' }}>
              Enviar otro paquete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

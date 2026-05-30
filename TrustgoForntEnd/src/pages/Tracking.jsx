import { useState } from 'react';
import { api } from '../services/api';
import '../styles/Tracking.css';

export default function Tracking() {
  const [busqueda, setBusqueda] = useState('');
  const [resultado, setResultado] = useState(null);
  const [noEncontrado, setNoEncontrado] = useState(false);
  const [cargando, setCargando] = useState(false);

  const buscar = async (e) => {
    e.preventDefault();
    if (!busqueda.trim()) return;
    setCargando(true); setResultado(null); setNoEncontrado(false);
    try {
      const envio = await api.buscarPorRastreo(busqueda.trim());
      setResultado(envio);
    } catch {
      setNoEncontrado(true);
    }
    setCargando(false);
  };

  const obtenerClaseEstado = (estado) => {
    if (!estado) return 'status-pendiente';
    const e = estado.toLowerCase();
    if (e.includes('entreg')) return 'status-entregado';
    if (e.includes('transit') || e.includes('recogido')) return 'status-transito';
    if (e.includes('cancel')) return 'status-cancelado';
    return 'status-pendiente';
  };

  return (
    <div className="tracking-page">
      <div className="tracking-container animate-fadeIn">
        <div className="tracking-header">
          <h1>🔍 Rastrear Envio</h1>
          <p>Ingresa tu numero de rastreo para conocer el estado de tu paquete</p>
        </div>

        <form onSubmit={buscar} className="tracking-search">
          <input
            className="form-input tracking-input"
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
            placeholder="Ingresa tu numero de rastreo (Ej: TG-20260530-0001)"
          />
          <button type="submit" className="btn btn-primary btn-lg" disabled={cargando}>
            {cargando ? 'Buscando...' : 'Buscar'}
          </button>
        </form>

        {resultado && (
          <div className="tracking-result card animate-slideUp">
            <div className="tracking-result-header">
              <h2>Envio {resultado.numeroRastreo}</h2>
              <span className={`status-badge ${obtenerClaseEstado(resultado.estado)}`}>{resultado.estado}</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1.5rem' }}>
              <div style={{ background: 'var(--bg-light, #f8f9fa)', padding: '1rem', borderRadius: '8px' }}>
                <h3 style={{ fontSize: '0.85rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>📍 Origen</h3>
                <p style={{ margin: '0.25rem 0' }}><strong>Direccion:</strong> {resultado.direccionRecogida}</p>
                <p style={{ margin: '0.25rem 0' }}><strong>Ciudad:</strong> {resultado.ciudadRecogida}</p>
                <p style={{ margin: '0.25rem 0' }}><strong>Telefono:</strong> {resultado.telefonoRecogida}</p>
              </div>
              <div style={{ background: 'var(--bg-light, #f8f9fa)', padding: '1rem', borderRadius: '8px' }}>
                <h3 style={{ fontSize: '0.85rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>🏠 Destino</h3>
                <p style={{ margin: '0.25rem 0' }}><strong>Destinatario:</strong> {resultado.nombreDestinatario}</p>
                <p style={{ margin: '0.25rem 0' }}><strong>Direccion:</strong> {resultado.direccionDestino}</p>
                <p style={{ margin: '0.25rem 0' }}><strong>Ciudad:</strong> {resultado.ciudadDestino}</p>
                <p style={{ margin: '0.25rem 0' }}><strong>Telefono:</strong> {resultado.telefonoDestinatario}</p>
              </div>
            </div>

            <div className="tracking-details" style={{ marginTop: '1rem' }}>
              <div className="tracking-detail"><span className="detail-label">Contenido</span><span className="detail-value">{resultado.descripcionPaquete}</span></div>
              <div className="tracking-detail"><span className="detail-label">Peso</span><span className="detail-value">{resultado.pesoPaquete}</span></div>
              <div className="tracking-detail"><span className="detail-label">Fecha de Envio</span><span className="detail-value">{resultado.fechaEnvio}</span></div>
              <div className="tracking-detail"><span className="detail-label">Entrega Estimada</span><span className="detail-value">{resultado.fechaEstimada}</span></div>
            </div>
          </div>
        )}

        {noEncontrado && (
          <div className="card animate-slideUp" style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>📭</div>
            <h3 style={{ color: 'var(--primary)' }}>Envio no encontrado</h3>
            <p style={{ color: 'var(--text-light)' }}>Verifica el numero de rastreo e intenta nuevamente</p>
          </div>
        )}
      </div>
    </div>
  );
}

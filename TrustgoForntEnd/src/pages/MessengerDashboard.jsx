import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import '../styles/Dashboard.css';

export default function MessengerDashboard() {
  const { user } = useAuth();
  const [envios, setEnvios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState({ tipo: '', texto: '' });

  const cargarEnvios = async () => {
    if (!user?.id) return;
    setCargando(true);
    try {
      const datos = await api.getEnviosPorColaborador(user.id);
      setEnvios(Array.isArray(datos) ? datos : []);
    } catch { /* sin datos */ }
    setCargando(false);
  };

  useEffect(() => {
    cargarEnvios();
  }, [user]);

  const actualizarEstado = async (envioId, nuevoEstado) => {
    try {
      await api.actualizarEstadoEnvio(envioId, nuevoEstado);
      setMensaje({ tipo: 'success', texto: `El envío se actualizó a: ${nuevoEstado}` });
      cargarEnvios();
    } catch (err) {
      setMensaje({ tipo: 'danger', texto: err.message || 'Error al actualizar el estado' });
    }
  };

  const obtenerClaseEstado = (estado) => {
    if (!estado) return 'status-pendiente';
    const e = estado.toLowerCase();
    if (e.includes('entreg')) return 'status-entregado';
    if (e.includes('transit') || e.includes('enviad') || e.includes('recog')) return 'status-transito';
    if (e.includes('cancel')) return 'status-cancelado';
    return 'status-pendiente';
  };

  return (
    <div className="dashboard">
      <div className="dashboard-container animate-fadeIn">
        <div className="dashboard-header">
          <h1>🚚 Panel de Mensajero</h1>
          <p>Bienvenido, {user?.nombre} — aquí puedes ver y gestionar tus envíos asignados</p>
        </div>

        {mensaje.texto && (
          <div className={`alert alert-${mensaje.tipo}`} style={{ marginBottom: '1.5rem' }}>
            {mensaje.texto}
          </div>
        )}

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-value">{envios.length}</div>
            <div className="stat-label">Total Envíos</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-value">{envios.filter(e => e.estado === 'Pendiente').length}</div>
            <div className="stat-label">Pendientes</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-value">{envios.filter(e => e.estado === 'Entregado').length}</div>
            <div className="stat-label">Entregados</div>
          </div>
        </div>

        <div className="dashboard-section">
          <h2>Envíos Asignados</h2>
          {cargando ? (
            <div className="spinner-wrapper"><div className="spinner"></div></div>
          ) : envios.length > 0 ? (
            <div className="envio-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
              {envios.map(env => (
                <div className="envio-card card" key={env.id || env.idEnvio} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '1.5rem' }}>
                  <div>
                    <div className="envio-card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid #e9ecef', paddingBottom: '0.5rem' }}>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--primary)' }}>
                        #{env.numeroRastreo || env.idEnvio || `ENV-${env.id}`}
                      </h3>
                      <span className={`status-badge ${obtenerClaseEstado(env.estado)}`}>{env.estado}</span>
                    </div>
                    <div className="envio-card-body" style={{ fontSize: '0.9rem', lineHeight: '1.6', color: 'var(--text)', marginBottom: '1.5rem' }}>
                      {env.descripcionPaquete && (
                        <p style={{ marginBottom: '0.5rem' }}>
                          <strong>Contenido:</strong> {env.descripcionPaquete}
                          {env.pesoPaquete && ` (${env.pesoPaquete})`}
                        </p>
                      )}
                      {env.nombreDestinatario && (
                        <p style={{ marginBottom: '0.5rem' }}>
                          <strong>Destinatario:</strong> {env.nombreDestinatario}
                          {env.telefonoDestinatario && ` (${env.telefonoDestinatario})`}
                        </p>
                      )}
                      <p style={{ marginBottom: '0.5rem' }}>
                        <strong>Dirección Recogida:</strong> {env.direccionRecogida ? `${env.direccionRecogida}, ${env.ciudadRecogida}` : 'N/A'}
                      </p>
                      <p style={{ marginBottom: '0.5rem' }}>
                        <strong>Dirección Entrega:</strong> {env.direccionDestino ? `${env.direccionDestino}, ${env.ciudadDestino}` : env.destino}
                      </p>
                      <p style={{ marginBottom: '0.5rem' }}>
                        <strong>Fecha Envió:</strong> {env.fechaEnvio}
                      </p>
                      {env.fechaEstimada && (
                        <p style={{ marginBottom: '0.5rem' }}>
                          <strong>Fecha Estimada:</strong> {env.fechaEstimada}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="envio-card-footer" style={{ borderTop: '1px solid #e9ecef', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label className="form-label" style={{ fontSize: '0.8rem', fontWeight: '600', marginBottom: 0 }}>Actualizar Estado:</label>
                    <select
                      className="form-select"
                      style={{ margin: 0, padding: '6px 12px', fontSize: '0.85rem' }}
                      value={env.estado || 'Pendiente'}
                      onChange={(e) => actualizarEstado(env.id || env.idEnvio, e.target.value)}
                    >
                      <option value="Pendiente">Pendiente</option>
                      <option value="Recogido">Recogido</option>
                      <option value="En tránsito">En tránsito</option>
                      <option value="Entregado">Entregado</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <p>No tienes envíos asignados en este momento</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

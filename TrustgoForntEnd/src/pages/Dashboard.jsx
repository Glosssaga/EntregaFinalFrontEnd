import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import '../styles/Dashboard.css';

export default function Dashboard() {
  const { user } = useAuth();
  const [envios, setEnvios] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const datos = await api.getEnviosPorCliente(user.id);
        setEnvios(Array.isArray(datos) ? datos : []);
      } catch { /* sin datos */ }
      setCargando(false);
    };
    if (user?.id) cargarDatos();
  }, [user]);

  const enTransito = envios.filter(e => ['Recogido', 'En transito'].includes(e.estado)).length;
  const entregados = envios.filter(e => e.estado === 'Entregado').length;
  const pendientes = envios.filter(e => e.estado === 'Pendiente').length;

  const obtenerClaseEstado = (estado) => {
    if (!estado) return 'status-pendiente';
    const e = estado.toLowerCase();
    if (e.includes('entreg')) return 'status-entregado';
    if (e.includes('transit') || e.includes('recogido')) return 'status-transito';
    if (e.includes('cancel')) return 'status-cancelado';
    return 'status-pendiente';
  };

  const copiar = (texto) => navigator.clipboard.writeText(texto);

  return (
    <div className="dashboard">
      <div className="dashboard-container animate-fadeIn">
        <div className="dashboard-header">
          <h1>Bienvenido, {user?.nombre || 'Usuario'}</h1>
          <p>Panel de control — gestiona tus envios</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-value">{envios.length}</div>
            <div className="stat-label">Mis Envios</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-value">{pendientes}</div>
            <div className="stat-label">Pendientes</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🚚</div>
            <div className="stat-value">{enTransito}</div>
            <div className="stat-label">En Transito</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-value">{entregados}</div>
            <div className="stat-label">Entregados</div>
          </div>
        </div>

        <div className="quick-actions">
          <Link to="/envia" className="quick-action-card">
            <span className="quick-action-icon">📦</span>
            <div className="quick-action-text">
              <h3>Enviar Paquete</h3>
              <p>Crea un nuevo envio</p>
            </div>
          </Link>
          <Link to="/rastreo" className="quick-action-card">
            <span className="quick-action-icon">🔍</span>
            <div className="quick-action-text">
              <h3>Rastrear Envio</h3>
              <p>Busca por numero de rastreo</p>
            </div>
          </Link>
          <Link to="/historial" className="quick-action-card">
            <span className="quick-action-icon">📋</span>
            <div className="quick-action-text">
              <h3>Mi Historial</h3>
              <p>Revisa todos tus envios</p>
            </div>
          </Link>
        </div>

        <div className="dashboard-section">
          <h2>Mis Envios Recientes</h2>
          {cargando ? (
            <div className="spinner-wrapper"><div className="spinner"></div></div>
          ) : envios.length > 0 ? (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>N° Rastreo</th>
                    <th>Destinatario</th>
                    <th>Ciudad Destino</th>
                    <th>Fecha</th>
                    <th>Estado</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {envios.slice(0, 5).map(env => (
                    <tr key={env.id}>
                      <td><strong style={{ color: 'var(--primary)' }}>{env.numeroRastreo}</strong></td>
                      <td>{env.nombreDestinatario}</td>
                      <td>{env.ciudadDestino}</td>
                      <td>{env.fechaEnvio}</td>
                      <td><span className={`status-badge ${obtenerClaseEstado(env.estado)}`}>{env.estado}</span></td>
                      <td>
                        <button className="btn btn-sm btn-outline" onClick={() => copiar(env.numeroRastreo)} title="Copiar numero de rastreo">
                          📋
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {envios.length > 5 && (
                <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                  <Link to="/historial" className="btn btn-outline">Ver todos mis envios</Link>
                </div>
              )}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <p>No tienes envios registrados</p>
              <Link to="/envia" className="btn btn-primary" style={{ marginTop: '1rem' }}>Crear mi primer envio</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

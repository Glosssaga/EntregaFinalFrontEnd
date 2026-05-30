import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import '../styles/ShipmentHistory.css';

export default function ShipmentHistory() {
  const { user } = useAuth();
  const [envios, setEnvios] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargar = async () => {
      try {
        const datos = await api.getEnviosPorCliente(user.id);
        setEnvios(Array.isArray(datos) ? datos : []);
      } catch { /* sin datos */ }
      setCargando(false);
    };
    if (user?.id) cargar();
  }, [user]);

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
    <div className="history-page">
      <div className="history-container animate-fadeIn">
        <h1>📋 Mi Historial de Envios</h1>
        <p className="history-subtitle">Consulta todos los envios que has realizado</p>

        {cargando ? (
          <div className="spinner-wrapper"><div className="spinner"></div></div>
        ) : envios.length > 0 ? (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>N° Rastreo</th>
                  <th>Contenido</th>
                  <th>Destinatario</th>
                  <th>Ciudad Destino</th>
                  <th>Fecha</th>
                  <th>Estado</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {envios.map(env => (
                  <tr key={env.id}>
                    <td><strong style={{ color: 'var(--primary)' }}>{env.numeroRastreo}</strong></td>
                    <td>{env.descripcionPaquete}</td>
                    <td>{env.nombreDestinatario}</td>
                    <td>{env.ciudadDestino}</td>
                    <td>{env.fechaEnvio}</td>
                    <td><span className={`status-badge ${obtenerClaseEstado(env.estado)}`}>{env.estado}</span></td>
                    <td>
                      <button className="btn btn-sm btn-outline" onClick={() => copiar(env.numeroRastreo)} title="Copiar numero">
                        📋
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <p>No tienes envios en el historial</p>
          </div>
        )}
      </div>
    </div>
  );
}

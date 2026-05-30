import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import '../styles/Dashboard.css';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [tabActiva, setTabActiva] = useState('colaboradores');
  const [datos, setDatos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [mensaje, setMensaje] = useState({ tipo: '', texto: '' });
  const [colaboradoresList, setColaboradoresList] = useState([]);

  useEffect(() => {
    const cargarColaboradores = async () => {
      try {
        const res = await api.getColaboradores();
        setColaboradoresList(Array.isArray(res) ? res.filter(c => c.rol === 'mensajero') : []);
      } catch { /* sin datos */ }
    };
    cargarColaboradores();
  }, []);

  // Formularios para cada entidad
  const [formColaborador, setFormColaborador] = useState({
    idColaborador: '', nombreColaborador: '', cargo: 'Mensajero',
    telefono: '', password: '', rol: 'mensajero', activo: 'SI'
  });
  const [formCliente, setFormCliente] = useState({
    idCliente: '', nombreCliente: '', direccionCliente: '',
    telefonoCliente: '', password: '', activo: 'SI'
  });
  const [formEnvio, setFormEnvio] = useState({
    idEnvio: '', destino: '', fechaEnvio: new Date().toISOString().split('T')[0], estado: 'Pendiente'
  });
  const [formPaquete, setFormPaquete] = useState({
    idPaquete: '', descripcion: '', peso: '', destino: ''
  });
  const [formOficina, setFormOficina] = useState({
    idOficina: '', nombreOficina: '', direccionOficina: '', telefonoOficina: '', activo: 'SI'
  });

  // Cargar datos según la tab activa
  useEffect(() => {
    cargarDatos();
  }, [tabActiva]);

  const cargarDatos = async () => {
    setCargando(true);
    setMensaje({ tipo: '', texto: '' });
    try {
      let resultado;
      switch (tabActiva) {
        case 'colaboradores': resultado = await api.getColaboradores(); break;
        case 'clientes': resultado = await api.getClientes(); break;
        case 'envios': resultado = await api.getEnvios(); break;
        case 'paquetes': resultado = await api.getPaquetes(); break;
        case 'oficinas': resultado = await api.getOficinas(); break;
        default: resultado = [];
      }
      setDatos(Array.isArray(resultado) ? resultado : []);
    } catch {
      setDatos([]);
    }
    setCargando(false);
  };

  const abrirModal = () => { setModalAbierto(true); setMensaje({ tipo: '', texto: '' }); };
  const cerrarModal = () => { setModalAbierto(false); };

  // Guardar nuevo registro según la tab
  const guardarRegistro = async (e) => {
    e.preventDefault();
    setCargando(true);
    setMensaje({ tipo: '', texto: '' });
    
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}[\]:;<>,.?~\\/-]).{8,30}$/;

    try {
      switch (tabActiva) {
        case 'colaboradores':
          if (!formColaborador.idColaborador.trim()) throw new Error('La identificación es obligatoria');
          if (formColaborador.idColaborador.trim().length < 7 || formColaborador.idColaborador.trim().length > 12) throw new Error('La identificación debe tener entre 7 y 12 dígitos');
          if (!formColaborador.nombreColaborador.trim()) throw new Error('El nombre completo es obligatorio');
          if (formColaborador.nombreColaborador.trim().length < 3) throw new Error('El nombre completo debe tener al menos 3 caracteres');
          if (!formColaborador.telefono.trim()) throw new Error('El teléfono es obligatorio');
          if (formColaborador.telefono.replace(/\D/g, '').length !== 10) throw new Error('El teléfono debe tener exactamente 10 dígitos');
          if (!formColaborador.password.trim()) throw new Error('La contraseña es obligatoria');
          if (!passwordRegex.test(formColaborador.password)) throw new Error('La contraseña debe tener al menos 8 caracteres, incluyendo una mayúscula, una minúscula, un número y un símbolo');

          await api.createColaborador(formColaborador);
          setFormColaborador({ idColaborador: '', nombreColaborador: '', cargo: 'Mensajero', telefono: '', password: '', rol: 'mensajero', activo: 'SI' });
          break;
        case 'clientes':
          if (!formCliente.idCliente.trim()) throw new Error('La identificación es obligatoria');
          if (formCliente.idCliente.trim().length < 7 || formCliente.idCliente.trim().length > 12) throw new Error('La identificación debe tener entre 7 y 12 dígitos');
          if (!formCliente.nombreCliente.trim()) throw new Error('El nombre es obligatorio');
          if (formCliente.nombreCliente.trim().length < 3) throw new Error('El nombre debe tener al menos 3 caracteres');
          if (!formCliente.direccionCliente.trim()) throw new Error('La dirección es obligatoria');
          if (formCliente.direccionCliente.trim().length < 5) throw new Error('La dirección debe tener al menos 5 caracteres');
          if (!formCliente.telefonoCliente.trim()) throw new Error('El teléfono es obligatorio');
          if (formCliente.telefonoCliente.replace(/\D/g, '').length !== 10) throw new Error('El teléfono debe tener exactamente 10 dígitos');
          if (!formCliente.password.trim()) throw new Error('La contraseña es obligatoria');
          if (!passwordRegex.test(formCliente.password)) throw new Error('La contraseña debe tener al menos 8 caracteres, incluyendo una mayúscula, una minúscula, un número y un símbolo');

          await api.createCliente(formCliente);
          setFormCliente({ idCliente: '', nombreCliente: '', direccionCliente: '', telefonoCliente: '', password: '', activo: 'SI' });
          break;
        case 'envios':
          if (!formEnvio.idEnvio.trim()) throw new Error('El ID de envío es obligatorio');
          if (!formEnvio.destino.trim()) throw new Error('El destino es obligatorio');
          if (formEnvio.destino.trim().length < 5) throw new Error('El destino debe tener al menos 5 caracteres');

          await api.createEnvio(formEnvio);
          setFormEnvio({ idEnvio: '', destino: '', fechaEnvio: new Date().toISOString().split('T')[0], estado: 'Pendiente' });
          break;
        case 'paquetes':
          if (!formPaquete.idPaquete.trim()) throw new Error('El ID de paquete es obligatorio');
          if (!formPaquete.descripcion.trim()) throw new Error('La descripción es obligatoria');
          if (formPaquete.descripcion.trim().length < 3) throw new Error('La descripción debe tener al menos 3 caracteres');
          if (!formPaquete.peso.trim()) throw new Error('El peso es obligatorio');
          if (!formPaquete.destino.trim()) throw new Error('El destino es obligatorio');

          await api.createPaquete(formPaquete);
          setFormPaquete({ idPaquete: '', descripcion: '', peso: '', destino: '' });
          break;
        case 'oficinas':
          if (!formOficina.idOficina.trim()) throw new Error('El ID de oficina es obligatorio');
          if (!formOficina.nombreOficina.trim()) throw new Error('El nombre es obligatorio');
          if (formOficina.nombreOficina.trim().length < 3) throw new Error('El nombre debe tener al menos 3 caracteres');
          if (!formOficina.direccionOficina.trim()) throw new Error('La dirección es obligatoria');
          if (!formOficina.telefonoOficina.trim()) throw new Error('El teléfono es obligatorio');
          if (formOficina.telefonoOficina.replace(/\D/g, '').length !== 10) throw new Error('El teléfono debe tener exactamente 10 dígitos');

          await api.createOficina(formOficina);
          setFormOficina({ idOficina: '', nombreOficina: '', direccionOficina: '', telefonoOficina: '', activo: 'SI' });
          break;
      }
      setMensaje({ tipo: 'success', texto: 'Registro creado exitosamente' });
      cerrarModal();
      cargarDatos();
    } catch (err) {
      setMensaje({ tipo: 'danger', texto: err.message || 'Error al crear registro' });
    }
    setCargando(false);
  };

  // Eliminar registro (solo para entidades con CRUD completo)
  const eliminarRegistro = async (id) => {
    if (!confirm('¿Esta seguro que desea eliminar el registro?')) return;
    try {
      if (tabActiva === 'clientes') await api.deleteCliente(id);
      setMensaje({ tipo: 'success', texto: 'Registro eliminado' });
      cargarDatos();
    } catch (err) {
      setMensaje({ tipo: 'danger', texto: err.message || 'Error al eliminar' });
    }
  };

  const asignarMensajeroAEnvio = async (envioId, colaboradorId) => {
    try {
      await api.asignarMensajero(envioId, colaboradorId);
      setMensaje({ tipo: 'success', texto: 'Mensajero asignado correctamente al envío' });
      cargarDatos();
    } catch (err) {
      setMensaje({ tipo: 'danger', texto: err.message || 'Error al asignar mensajero' });
    }
  };

  // Nombres de tabs
  const tabs = [
    { id: 'colaboradores', label: '👥 Colaboradores' },
    { id: 'clientes', label: '🧑 Clientes' },
    { id: 'envios', label: '📦 Envíos' },
    { id: 'paquetes', label: '📋 Paquetes' },
    { id: 'oficinas', label: '🏢 Oficinas' },
    { id: 'analiticas', label: '📊 Analíticas' },
  ];

  // Títulos del modal por tab
  const titulosModal = {
    colaboradores: 'Registrar Mensajero / Colaborador',
    clientes: 'Registrar Cliente',
    envios: 'Crear Envío',
    paquetes: 'Crear Paquete',
    oficinas: 'Registrar Oficina',
  };

  // Renderizar tabla según la tab
  const renderizarTabla = () => {
    if (tabActiva === 'analiticas') {
      return (
        <div className="analytics-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem', padding: '1rem' }}>
          <div className="card">
            <h3 style={{ textAlign: 'center', marginBottom: '1rem' }}>Top Oficinas</h3>
            <img src="/graficas/oficinas_top_barras.png" alt="Top Oficinas" style={{ width: '100%', borderRadius: '8px' }} />
          </div>
          <div className="card">
            <h3 style={{ textAlign: 'center', marginBottom: '1rem' }}>Estado de Casa Matriz</h3>
            <img src="/graficas/casamatriz_tipo_barras.png" alt="Tipo Casa Matriz" style={{ width: '100%', borderRadius: '8px' }} />
          </div>
          <div className="card">
            <h3 style={{ textAlign: 'center', marginBottom: '1rem' }}>Roles de Colaboradores</h3>
            <img src="/graficas/colaboradores_cargos_barras.png" alt="Cargos Colaboradores" style={{ width: '100%', borderRadius: '8px' }} />
          </div>
          <div className="card">
            <h3 style={{ textAlign: 'center', marginBottom: '1rem' }}>Sucursales de Clientes</h3>
            <img src="/graficas/sucursalcliente_activos_pastel.png" alt="Sucursal Clientes" style={{ width: '100%', borderRadius: '8px' }} />
          </div>
        </div>
      );
    }

    if (cargando) return <div className="spinner-wrapper"><div className="spinner"></div></div>;
    if (datos.length === 0) return <div className="empty-state"><div className="empty-icon">📭</div><p>No hay registros</p></div>;

    switch (tabActiva) {
      case 'colaboradores':
        return (
          <div className="table-container">
            <table className="data-table">
              <thead><tr><th>ID</th><th>Nombre</th><th>Cargo</th><th>Teléfono</th><th>Contraseña</th><th>Rol</th><th>Activo</th></tr></thead>
              <tbody>
                {datos.map(c => (
                  <tr key={c.idColaborador}>
                    <td><strong>{c.idColaborador}</strong></td>
                    <td>{c.nombreColaborador}</td>
                    <td>{c.cargo}</td>
                    <td>{c.telefono}</td>
                    <td><code style={{background: '#f0f0f0', padding: '2px 6px', borderRadius: '4px'}}>{c.password}</code></td>
                    <td><span className={`badge badge-${c.rol || 'mensajero'}`}>{c.rol || 'N/A'}</span></td>
                    <td>{c.activo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'clientes':
        return (
          <div className="table-container">
            <table className="data-table">
              <thead><tr><th>ID</th><th>Nombre</th><th>Dirección</th><th>Teléfono</th><th>Contraseña</th><th>Activo</th><th>Acciones</th></tr></thead>
              <tbody>
                {datos.map(c => (
                  <tr key={c.idCliente}>
                    <td><strong>{c.idCliente}</strong></td>
                    <td>{c.nombreCliente}</td>
                    <td>{c.direccionCliente}</td>
                    <td>{c.telefonoCliente}</td>
                    <td><code style={{background: '#f0f0f0', padding: '2px 6px', borderRadius: '4px'}}>{c.password}</code></td>
                    <td>{c.activo}</td>
                    <td><button className="btn btn-sm btn-danger" onClick={() => eliminarRegistro(c.idCliente)}>Eliminar</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'envios':
        return (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>N° Rastreo / ID</th>
                  <th>Destinatario</th>
                  <th>Destino</th>
                  <th>Fecha</th>
                  <th>Costo</th>
                  <th>Estado</th>
                  <th>Mensajero Asignado</th>
                </tr>
              </thead>
              <tbody>
                {datos.map(e => (
                  <tr key={e.id || e.idEnvio}>
                    <td>
                      <strong>{e.numeroRastreo || e.idEnvio || `ENV-${e.id}`}</strong>
                    </td>
                    <td>
                      {e.nombreDestinatario ? (
                        <div>
                          <div style={{ fontWeight: '600' }}>{e.nombreDestinatario}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>{e.telefonoDestinatario}</div>
                        </div>
                      ) : (
                        'N/A'
                      )}
                    </td>
                    <td>
                      {e.direccionDestino ? (
                        <div>
                          <div>{e.direccionDestino}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>{e.ciudadDestino}</div>
                        </div>
                      ) : (
                        e.destino
                      )}
                    </td>
                    <td>{e.fechaEnvio}</td>
                    <td>
                      {e.costo ? (
                        <span style={{ fontWeight: '500', color: 'var(--accent)' }}>
                          ${e.costo.toLocaleString('es-CO')}
                        </span>
                      ) : (
                        'N/A'
                      )}
                    </td>
                    <td>
                      <span className={`status-badge status-${(e.estado || 'pendiente').toLowerCase()}`}>
                        {e.estado}
                      </span>
                    </td>
                    <td>
                      <select
                        className="form-select"
                        style={{ margin: 0, padding: '4px 8px', fontSize: '0.85rem', width: 'auto', display: 'inline-block' }}
                        value={e.idColaborador || ''}
                        onChange={(event) => asignarMensajeroAEnvio(e.id || e.idEnvio, event.target.value)}
                      >
                        <option value="">-- Sin Asignar --</option>
                        {colaboradoresList.map(colab => (
                          <option key={colab.idColaborador} value={colab.idColaborador}>
                            {colab.nombreColaborador} ({colab.idColaborador})
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'paquetes':
        return (
          <div className="table-container">
            <table className="data-table">
              <thead><tr><th>ID Paquete</th><th>Descripción</th><th>Peso</th><th>Destino</th></tr></thead>
              <tbody>
                {datos.map(p => (
                  <tr key={p.idPaquete}>
                    <td><strong>{p.idPaquete}</strong></td>
                    <td>{p.descripcion}</td>
                    <td>{p.peso}</td>
                    <td>{p.destino}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'oficinas':
        return (
          <div className="table-container">
            <table className="data-table">
              <thead><tr><th>ID</th><th>Nombre</th><th>Dirección</th><th>Teléfono</th><th>Activo</th></tr></thead>
              <tbody>
                {datos.map(o => (
                  <tr key={o.idOficina}>
                    <td><strong>{o.idOficina}</strong></td>
                    <td>{o.nombreOficina}</td>
                    <td>{o.direccionOficina}</td>
                    <td>{o.telefonoOficina}</td>
                    <td>{o.activo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      default: return null;
    }
  };

  // Renderizar formulario del modal
  const renderizarFormulario = () => {
    switch (tabActiva) {
      case 'colaboradores':
        return (<>
          <div className="form-group"><label className="form-label">Identificación <span style={{color:'red'}}>*</span></label><input className="form-input" value={formColaborador.idColaborador} onChange={e => setFormColaborador({...formColaborador, idColaborador: e.target.value.replace(/\D/g, '').slice(0, 12)})} placeholder="Número de identificación" /></div>
          <div className="form-group"><label className="form-label">Nombre Completo <span style={{color:'red'}}>*</span></label><input className="form-input" value={formColaborador.nombreColaborador} onChange={e => setFormColaborador({...formColaborador, nombreColaborador: e.target.value.replace(/[^a-zA-ZñÑáéíóúÁÉÍÓÚ\s]/g, '').slice(0, 50)})} placeholder="Nombre del colaborador" /></div>
          <div className="form-group"><label className="form-label">Cargo</label><input className="form-input" value={formColaborador.cargo} onChange={e => setFormColaborador({...formColaborador, cargo: e.target.value})} /></div>
          <div className="form-group"><label className="form-label">Teléfono <span style={{color:'red'}}>*</span></label><input className="form-input" value={formColaborador.telefono} onChange={e => setFormColaborador({...formColaborador, telefono: e.target.value.replace(/\D/g, '').slice(0, 10)})} placeholder="Ej: 3001234567 (10 dígitos)" /></div>
          <div className="form-group"><label className="form-label">Contraseña <span style={{color:'red'}}>*</span></label><input className="form-input" type="password" value={formColaborador.password} onChange={e => setFormColaborador({...formColaborador, password: e.target.value})} placeholder="Contraseña segura" /></div>
          <div className="form-group"><label className="form-label">Rol</label>
            <select className="form-select" value={formColaborador.rol} onChange={e => setFormColaborador({...formColaborador, rol: e.target.value})}>
              <option value="mensajero">Mensajero</option>
              <option value="admin">Administrador</option>
            </select>
          </div>
        </>);
      case 'clientes':
        return (<>
          <div className="form-group"><label className="form-label">Identificación <span style={{color:'red'}}>*</span></label><input className="form-input" value={formCliente.idCliente} onChange={e => setFormCliente({...formCliente, idCliente: e.target.value.replace(/\D/g, '').slice(0, 12)})} /></div>
          <div className="form-group"><label className="form-label">Nombre <span style={{color:'red'}}>*</span></label><input className="form-input" value={formCliente.nombreCliente} onChange={e => setFormCliente({...formCliente, nombreCliente: e.target.value.replace(/[^a-zA-ZñÑáéíóúÁÉÍÓÚ\s]/g, '').slice(0, 50)})} /></div>
          <div className="form-group"><label className="form-label">Dirección <span style={{color:'red'}}>*</span></label><input className="form-input" value={formCliente.direccionCliente} onChange={e => setFormCliente({...formCliente, direccionCliente: e.target.value.slice(0, 100)})} /></div>
          <div className="form-group"><label className="form-label">Teléfono <span style={{color:'red'}}>*</span></label><input className="form-input" value={formCliente.telefonoCliente} onChange={e => setFormCliente({...formCliente, telefonoCliente: e.target.value.replace(/\D/g, '').slice(0, 10)})} placeholder="Ej: 3001234567 (10 dígitos)" /></div>
          <div className="form-group"><label className="form-label">Contraseña <span style={{color:'red'}}>*</span></label><input className="form-input" type="password" value={formCliente.password} onChange={e => setFormCliente({...formCliente, password: e.target.value})} /></div>
        </>);
      case 'envios':
        return (<>
          <div className="form-group"><label className="form-label">ID Envío <span style={{color:'red'}}>*</span></label><input className="form-input" value={formEnvio.idEnvio} onChange={e => setFormEnvio({...formEnvio, idEnvio: e.target.value})} placeholder="Ej: ENV001" /></div>
          <div className="form-group"><label className="form-label">Destino <span style={{color:'red'}}>*</span></label><input className="form-input" value={formEnvio.destino} onChange={e => setFormEnvio({...formEnvio, destino: e.target.value})} placeholder="Ciudad o dirección de destino" /></div>
          <div className="form-group"><label className="form-label">Fecha de Envío</label><input className="form-input" type="date" value={formEnvio.fechaEnvio} onChange={e => setFormEnvio({...formEnvio, fechaEnvio: e.target.value})} /></div>
          <div className="form-group"><label className="form-label">Estado</label>
            <select className="form-select" value={formEnvio.estado} onChange={e => setFormEnvio({...formEnvio, estado: e.target.value})}>
              <option value="Pendiente">Pendiente</option>
              <option value="Enviado">Enviado</option>
              <option value="En tránsito">En tránsito</option>
              <option value="Entregado">Entregado</option>
            </select>
          </div>
        </>);
      case 'paquetes':
        return (<>
          <div className="form-group"><label className="form-label">ID Paquete <span style={{color:'red'}}>*</span></label><input className="form-input" value={formPaquete.idPaquete} onChange={e => setFormPaquete({...formPaquete, idPaquete: e.target.value})} placeholder="Ej: PKG001" /></div>
          <div className="form-group"><label className="form-label">Descripción <span style={{color:'red'}}>*</span></label><input className="form-input" value={formPaquete.descripcion} onChange={e => setFormPaquete({...formPaquete, descripcion: e.target.value})} placeholder="Descripción del contenido" /></div>
          <div className="form-group"><label className="form-label">Peso <span style={{color:'red'}}>*</span></label><input className="form-input" value={formPaquete.peso} onChange={e => setFormPaquete({...formPaquete, peso: e.target.value})} placeholder="Ej: 2.5 kg" /></div>
          <div className="form-group"><label className="form-label">Destino <span style={{color:'red'}}>*</span></label><input className="form-input" value={formPaquete.destino} onChange={e => setFormPaquete({...formPaquete, destino: e.target.value})} placeholder="Ciudad de destino" /></div>
        </>);
      case 'oficinas':
        return (<>
          <div className="form-group"><label className="form-label">ID Oficina <span style={{color:'red'}}>*</span></label><input className="form-input" value={formOficina.idOficina} onChange={e => setFormOficina({...formOficina, idOficina: e.target.value})} /></div>
          <div className="form-group"><label className="form-label">Nombre <span style={{color:'red'}}>*</span></label><input className="form-input" value={formOficina.nombreOficina} onChange={e => setFormOficina({...formOficina, nombreOficina: e.target.value})} /></div>
          <div className="form-group"><label className="form-label">Dirección <span style={{color:'red'}}>*</span></label><input className="form-input" value={formOficina.direccionOficina} onChange={e => setFormOficina({...formOficina, direccionOficina: e.target.value})} /></div>
          <div className="form-group"><label className="form-label">Teléfono <span style={{color:'red'}}>*</span></label><input className="form-input" value={formOficina.telefonoOficina} onChange={e => setFormOficina({...formOficina, telefonoOficina: e.target.value.replace(/\D/g, '').slice(0, 10)})} placeholder="Ej: 3001234567 (10 dígitos)" /></div>
        </>);
      default: return null;
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-container animate-fadeIn">
        <div className="dashboard-header">
          <h1>⚙️ Panel de Administración</h1>
          <p>Bienvenido, {user?.nombre} — gestiona todos los recursos del sistema</p>
        </div>

        {mensaje.texto && <div className={`alert alert-${mensaje.tipo}`}>{mensaje.texto}</div>}

        {/* Pestañas */}
        <div className="tabs">
          {tabs.map(t => (
            <button key={t.id} className={`tab-btn ${tabActiva === t.id ? 'active' : ''}`} onClick={() => setTabActiva(t.id)}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Header con botón de agregar */}
        <div className="admin-header">
          <h2>{tabs.find(t => t.id === tabActiva)?.label}</h2>
          {tabActiva !== 'analiticas' && (
            <button className="btn btn-primary" onClick={abrirModal}>+ Nuevo Registro</button>
          )}
        </div>

        {/* Contenido de la tabla */}
        {renderizarTabla()}

        {/* Modal para agregar */}
        {modalAbierto && (
          <div className="modal-overlay" onClick={cerrarModal}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h3>{titulosModal[tabActiva]}</h3>
                <button className="modal-close" onClick={cerrarModal}>×</button>
              </div>
              <form onSubmit={guardarRegistro}>
                <div className="modal-body">
                  {renderizarFormulario()}
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-outline" onClick={cerrarModal}>Cancelar</button>
                  <button type="submit" className="btn btn-primary" disabled={cargando}>
                    {cargando ? 'Guardando...' : 'Guardar'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

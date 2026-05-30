const API_BASE = 'http://localhost:8082';

const headers = { 'Content-Type': 'application/json' };

const handleResponse = async (response) => {
  if (response.status === 204) return true;
  const text = await response.text();
  if (!text) return null;

  try {
    const data = JSON.parse(text);

    if (!response.ok) {
      const errorMsg = data.message || data.error || data.data || 'Error en la solicitud';
      throw new Error(errorMsg);
    }

    if (data.success === false) {
      throw new Error(data.message || data.error || 'Error en la solicitud');
    }

    if (data.data !== undefined && data.data !== null) {
      return data.data;
    }

    return data;
  } catch (e) {
    if (e.message && e.message !== 'Unexpected token') {
      throw e;
    }
    if (!response.ok) throw new Error(text || 'Error en la solicitud');
    return text;
  }
};

export const api = {
  // Autenticacion
  login: (username, password) =>
    fetch(`${API_BASE}/auth/login`, {
      method: 'POST', headers,
      body: JSON.stringify({ username, password })
    }).then(handleResponse),

  registerCliente: (data) =>
    fetch(`${API_BASE}/auth/register`, {
      method: 'POST', headers,
      body: JSON.stringify(data)
    }).then(handleResponse),

  // Clientes
  getClientes: () =>
    fetch(`${API_BASE}/clientes`, { headers }).then(handleResponse),
  getCliente: (id) =>
    fetch(`${API_BASE}/clientes/${id}`, { headers }).then(handleResponse),
  createCliente: (data) =>
    fetch(`${API_BASE}/clientes`, { method: 'POST', headers, body: JSON.stringify(data) }).then(handleResponse),
  updateCliente: (id, data) =>
    fetch(`${API_BASE}/clientes/${id}`, { method: 'PUT', headers, body: JSON.stringify(data) }).then(handleResponse),
  deleteCliente: (id) =>
    fetch(`${API_BASE}/clientes/${id}`, { method: 'DELETE', headers }).then(handleResponse),

  // Colaboradores
  getColaboradores: () =>
    fetch(`${API_BASE}/colaboradores`, { headers }).then(handleResponse),
  createColaborador: (data) =>
    fetch(`${API_BASE}/colaboradores`, { method: 'POST', headers, body: JSON.stringify(data) }).then(handleResponse),

  // Envios
  getEnvios: () =>
    fetch(`${API_BASE}/envios`, { headers }).then(handleResponse),
  getEnviosPorCliente: (idCliente) =>
    fetch(`${API_BASE}/envios/cliente/${idCliente}`, { headers }).then(handleResponse),
  getEnviosPorColaborador: (idColaborador) =>
    fetch(`${API_BASE}/envios/colaborador/${idColaborador}`, { headers }).then(handleResponse),
  buscarPorRastreo: (numero) =>
    fetch(`${API_BASE}/envios/rastreo/${numero}`, { headers }).then(handleResponse),
  createEnvio: (data) =>
    fetch(`${API_BASE}/envios`, { method: 'POST', headers, body: JSON.stringify(data) }).then(handleResponse),
  actualizarEstadoEnvio: (id, estado) =>
    fetch(`${API_BASE}/envios/${id}/estado`, { method: 'PUT', headers, body: JSON.stringify({ estado }) }).then(handleResponse),
  asignarMensajero: (id, idColaborador) =>
    fetch(`${API_BASE}/envios/${id}/asignar`, { method: 'PUT', headers, body: JSON.stringify({ idColaborador }) }).then(handleResponse),

  // Paquetes
  getPaquetes: () =>
    fetch(`${API_BASE}/paquetes`, { headers }).then(handleResponse),
  createPaquete: (data) =>
    fetch(`${API_BASE}/paquetes`, { method: 'POST', headers, body: JSON.stringify(data) }).then(handleResponse),

  // Estado Envio
  getEstadosEnvio: () =>
    fetch(`${API_BASE}/estadosenvio`, { headers }).then(handleResponse),
  createEstadoEnvio: (data) =>
    fetch(`${API_BASE}/estadosenvio`, { method: 'POST', headers, body: JSON.stringify(data) }).then(handleResponse),

  // Oficinas
  getOficinas: () =>
    fetch(`${API_BASE}/oficinas`, { headers }).then(handleResponse),
  createOficina: (data) =>
    fetch(`${API_BASE}/oficinas`, { method: 'POST', headers, body: JSON.stringify(data) }).then(handleResponse),

  // Casa Matriz
  getCasaMatriz: () =>
    fetch(`${API_BASE}/casamatriz`, { headers }).then(handleResponse),
  createCasaMatriz: (data) =>
    fetch(`${API_BASE}/casamatriz`, { method: 'POST', headers, body: JSON.stringify(data) }).then(handleResponse),
  updateCasaMatriz: (id, data) =>
    fetch(`${API_BASE}/casamatriz/${id}`, { method: 'PUT', headers, body: JSON.stringify(data) }).then(handleResponse),
  deleteCasaMatriz: (id) =>
    fetch(`${API_BASE}/casamatriz/${id}`, { method: 'DELETE', headers }).then(handleResponse),

  // Sucursal Cliente
  getSucursales: () =>
    fetch(`${API_BASE}/sucursalcliente`, { headers }).then(handleResponse),
  createSucursal: (data) =>
    fetch(`${API_BASE}/sucursalcliente`, { method: 'POST', headers, body: JSON.stringify(data) }).then(handleResponse),
  updateSucursal: (id, data) =>
    fetch(`${API_BASE}/sucursalcliente/${id}`, { method: 'PUT', headers, body: JSON.stringify(data) }).then(handleResponse),
  deleteSucursal: (id) =>
    fetch(`${API_BASE}/sucursalcliente/${id}`, { method: 'DELETE', headers }).then(handleResponse),
};

export default api;

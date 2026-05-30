import { createContext, useContext, useState, useCallback } from 'react';
import { api } from '../services/api';

// Contexto de envíos y paquetes
const ShipmentContext = createContext();

export function ShipmentProvider({ children }) {
  const [envios, setEnvios] = useState([]);
  const [paquetes, setPaquetes] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  // Obtener todos los envíos desde la API
  const obtenerEnvios = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const datos = await api.getEnvios();
      const lista = Array.isArray(datos) ? datos : [];
      setEnvios(lista);
      return lista;
    } catch (err) {
      setError(err.message || 'Error al obtener envíos');
      return [];
    } finally {
      setCargando(false);
    }
  }, []);

  // Obtener todos los paquetes desde la API
  const obtenerPaquetes = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const datos = await api.getPaquetes();
      const lista = Array.isArray(datos) ? datos : [];
      setPaquetes(lista);
      return lista;
    } catch (err) {
      setError(err.message || 'Error al obtener paquetes');
      return [];
    } finally {
      setCargando(false);
    }
  }, []);

  // Crear un nuevo envío
  const crearEnvio = async (datosEnvio) => {
    setCargando(true);
    setError(null);
    try {
      const resultado = await api.createEnvio(datosEnvio);
      setEnvios(prev => [...prev, resultado]);
      return resultado;
    } catch (err) {
      setError(err.message || 'Error al crear envío');
      throw err;
    } finally {
      setCargando(false);
    }
  };

  // Crear un nuevo paquete
  const crearPaquete = async (datosPaquete) => {
    setCargando(true);
    setError(null);
    try {
      const resultado = await api.createPaquete(datosPaquete);
      setPaquetes(prev => [...prev, resultado]);
      return resultado;
    } catch (err) {
      setError(err.message || 'Error al crear paquete');
      throw err;
    } finally {
      setCargando(false);
    }
  };

  // Buscar envío por número de rastreo
  const buscarEnvioPorId = useCallback(async (idEnvio) => {
    setCargando(true);
    setError(null);
    try {
      const todos = await api.getEnvios();
      const lista = Array.isArray(todos) ? todos : [];
      const encontrado = lista.find(e => e.idEnvio === idEnvio);
      return encontrado || null;
    } catch (err) {
      setError(err.message || 'Error al buscar envío');
      return null;
    } finally {
      setCargando(false);
    }
  }, []);

  const valor = {
    shipments: envios,
    packages: paquetes,
    loading: cargando,
    error,
    addShipment: crearEnvio,
    addPackage: crearPaquete,
    getAllShipments: obtenerEnvios,
    getAllPackages: obtenerPaquetes,
    getShipmentByTracking: buscarEnvioPorId,
    refreshShipments: obtenerEnvios,
    setError,
  };

  return (
    <ShipmentContext.Provider value={valor}>
      {children}
    </ShipmentContext.Provider>
  );
}

// Hook personalizado
export function useShipments() {
  const contexto = useContext(ShipmentContext);
  if (!contexto) {
    throw new Error('useShipments debe usarse dentro de un ShipmentProvider');
  }
  return contexto;
}

export default ShipmentContext;

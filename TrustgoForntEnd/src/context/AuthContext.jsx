import { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

// Contexto de autenticación
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Al montar, verificar si hay sesión guardada
  useEffect(() => {
    const guardado = localStorage.getItem('trustgo_usuario');
    if (guardado) {
      try {
        setUsuario(JSON.parse(guardado));
      } catch {
        localStorage.removeItem('trustgo_usuario');
      }
    }
    setCargando(false);
  }, []);

  // Iniciar sesión con la API real
  const iniciarSesion = async (username, password) => {
    setError(null);
    setCargando(true);
    try {
      const datos = await api.login(username, password);
      if (datos.success) {
        const datosUsuario = {
          id: datos.id,
          nombre: datos.nombre,
          rol: datos.rol,
          telefono: datos.telefono,
          cargo: datos.cargo || null,
          direccion: datos.direccion || null,
        };
        setUsuario(datosUsuario);
        localStorage.setItem('trustgo_usuario', JSON.stringify(datosUsuario));
        return datosUsuario;
      } else {
        throw new Error(datos.message || 'Credenciales incorrectas');
      }
    } catch (err) {
      const mensaje = err.message || 'Error al iniciar sesión';
      setError(mensaje);
      throw err;
    } finally {
      setCargando(false);
    }
  };

  // Registrar cliente nuevo con la API real
  const registrar = async (datosCliente) => {
    setError(null);
    setCargando(true);
    try {
      const resultado = await api.registerCliente(datosCliente);
      return resultado;
    } catch (err) {
      const mensaje = err.message || 'Error al registrarse';
      setError(mensaje);
      throw err;
    } finally {
      setCargando(false);
    }
  };

  // Cerrar sesión
  const cerrarSesion = () => {
    setUsuario(null);
    setError(null);
    localStorage.removeItem('trustgo_usuario');
  };

  const valor = {
    user: usuario,
    loading: cargando,
    error,
    isAuthenticated: !!usuario,
    login: iniciarSesion,
    register: registrar,
    logout: cerrarSesion,
    setError,
  };

  return (
    <AuthContext.Provider value={valor}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook personalizado para usar el contexto
export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return contexto;
}

export default AuthContext;

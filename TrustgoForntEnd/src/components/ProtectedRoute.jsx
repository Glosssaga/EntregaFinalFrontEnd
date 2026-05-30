import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Ruta protegida: redirige a /login si no está autenticado
export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="spinner-wrapper">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

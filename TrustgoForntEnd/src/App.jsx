import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ShipmentProvider } from './context/ShipmentContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import RoleProtectedRoute from './components/RoleProtectedRoute';

// Páginas
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import MessengerDashboard from './pages/MessengerDashboard';
import SendPackage from './pages/SendPackage';
import Tracking from './pages/Tracking';
import ShipmentHistory from './pages/ShipmentHistory';
import Services from './pages/Services';
import Contact from './pages/Contact';

import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ShipmentProvider>
          <div className="app-layout">
            <Navbar />
            <main className="app-content">
              <Routes>
                {/* Rutas públicas */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/servicios" element={<Services />} />
                <Route path="/rastreo" element={<Tracking />} />
                <Route path="/contacto" element={<Contact />} />

                {/* Rutas protegidas (requieren autenticación) */}
                <Route path="/dashboard" element={
                  <ProtectedRoute><Dashboard /></ProtectedRoute>
                } />
                <Route path="/envia" element={
                  <ProtectedRoute><SendPackage /></ProtectedRoute>
                } />
                <Route path="/historial" element={
                  <ProtectedRoute><ShipmentHistory /></ProtectedRoute>
                } />

                {/* Rutas protegidas por rol */}
                <Route path="/admin" element={
                  <RoleProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </RoleProtectedRoute>
                } />
                <Route path="/mensajero" element={
                  <RoleProtectedRoute allowedRoles={['mensajero']}>
                    <MessengerDashboard />
                  </RoleProtectedRoute>
                } />
              </Routes>
            </main>
            <Footer />
          </div>
        </ShipmentProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

import { useState } from 'react';
import '../styles/Invoice.css';

export function Invoice({ shipmentData, trackingNumber }) {
  const [isPrinting, setIsPrinting] = useState(false);

  const handlePrint = () => {
    setIsPrinting(true);
    setTimeout(() => {
      window.print();
      setIsPrinting(false);
    }, 100);
  };

  const calculateShippingCost = () => {
    const baseCost = 5000;
    const weightCost = shipmentData.pesoPaquete * 1000;
    const valueCost = shipmentData.valorDeclarado * 0.01; // 1% del valor declarado
    return baseCost + weightCost + valueCost;
  };

  const shippingCost = calculateShippingCost();
  const insurance = shipmentData.valorDeclarado * 0.02; // 2% de seguro
  const tax = (shippingCost + insurance) * 0.08; // 8% de impuesto
  const total = shippingCost + insurance + tax;

  const currentDate = new Date().toLocaleDateString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });

  return (
    <div className="invoice-container">
      <div className="invoice-header">
        <div className="invoice-title">
          <h1>TrustGO</h1>
          <p className="invoice-subtitle">FACTURA DE ENVÍO</p>
        </div>
        <div className="invoice-number">
          <p><strong>Número de Seguimiento:</strong></p>
          <p className="tracking-number">{trackingNumber}</p>
          <p><strong>Fecha:</strong> {currentDate}</p>
        </div>
      </div>

      <div className="invoice-body">
        <div className="invoice-section">
          <h3>Información del Remitente</h3>
          <div className="section-content">
            <p><strong>Nombre:</strong> {shipmentData.nombreRemitente}</p>
            <p><strong>Teléfono:</strong> {shipmentData.telefonoRemitente}</p>
            <p><strong>Email:</strong> {shipmentData.correoRemitente}</p>
            <p><strong>Dirección:</strong> {shipmentData.direccionRecogida}</p>
            <p><strong>Ciudad:</strong> {shipmentData.ciudadRecogida} {shipmentData.barrioRecogida && `- ${shipmentData.barrioRecogida}`}</p>
            <p><strong>Fecha y Hora de Recogida:</strong> {shipmentData.fechaRecogida} a las {shipmentData.horaRecogida}</p>
          </div>
        </div>

        <div className="invoice-section">
          <h3>Información del Destinatario</h3>
          <div className="section-content">
            <p><strong>Nombre:</strong> {shipmentData.nombreDestinatario}</p>
            <p><strong>Teléfono:</strong> {shipmentData.telefonoDestinatario}</p>
            <p><strong>Email:</strong> {shipmentData.correoDestinatario}</p>
            <p><strong>Dirección:</strong> {shipmentData.direccionEntrega}</p>
            <p><strong>Ciudad:</strong> {shipmentData.ciudadEntrega} {shipmentData.barrioEntrega && `- ${shipmentData.barrioEntrega}`}</p>
          </div>
        </div>

        <div className="invoice-section">
          <h3>Detalles del Paquete</h3>
          <div className="section-content">
            <p><strong>Descripción:</strong> {shipmentData.descripcionPaquete}</p>
            <p><strong>Peso:</strong> {shipmentData.pesoPaquete} kg</p>
            <p><strong>Valor Declarado:</strong> ${shipmentData.valorDeclarado.toLocaleString('es-ES')}</p>
          </div>
        </div>

        <div className="invoice-summary">
          <h3>Resumen de Costos</h3>
          <div className="cost-details">
            <div className="cost-row">
              <span>Costo de Envío:</span>
              <span>${shippingCost.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
            <div className="cost-row">
              <span>Seguro (2%):</span>
              <span>${insurance.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
            <div className="cost-row">
              <span>IVA (8%):</span>
              <span>${tax.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
            <div className="cost-row total">
              <span><strong>Total a Pagar:</strong></span>
              <span><strong>${total.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong></span>
            </div>
          </div>
        </div>

        <div className="invoice-footer">
          <p>Gracias por confiar en TrustGO para tu envío</p>
          <p>Puedes rastrear tu paquete en cualquier momento usando tu número de seguimiento</p>
        </div>
      </div>

      {!isPrinting && (
        <div className="invoice-actions">
          <button onClick={handlePrint} className="btn-print">
            🖨️ Imprimir Factura
          </button>
          <button onClick={() => window.location.href = '/'} className="btn-home">
            Ir a Inicio
          </button>
        </div>
      )}
    </div>
  );
}

export default Invoice;

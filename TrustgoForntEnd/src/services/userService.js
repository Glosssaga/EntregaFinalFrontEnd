// Servicio para gestionar usuarios, autenticación, gastos y envíos
// Con persistencia en localStorage

// Datos por defecto
const defaultUsers = [
  {
    id: 1,
    nombre: 'Juan Pérez',
    tipoDocumento: 'CC',
    documento: '1234567890',
    edad: 28,
    email: 'juan@example.com',
    role: 'cliente'
  },
  {
    id: 2,
    nombre: 'María García',
    tipoDocumento: 'CC',
    documento: '9876543210',
    edad: 25,
    email: 'maria@example.com',
    role: 'mensajero'
  },
  {
    id: 3,
    nombre: 'Gloria ossa',
    tipoDocumento: 'CC',
    documento: '454545',
    edad: 35,
    email: 'gloria@trustgo.com',
    password: '123*',
    role: 'admin'
  }
];

const defaultExpenses = [
  {
    id: 1,
    userId: '1234567890',
    valor: 15000,
    descripcion: 'Comida - Almuerzo',
    fecha: '2024-04-20',
    categoria: 'Alimentación'
  },
  {
    id: 2,
    userId: '1234567890',
    valor: 5000,
    descripcion: 'Transporte - Taxi',
    fecha: '2024-04-21',
    categoria: 'Transporte'
  },
  {
    id: 3,
    userId: '1234567890',
    valor: 25000,
    descripcion: 'Compra - Supermercado',
    fecha: '2024-04-22',
    categoria: 'Compras'
  }
];

// Funciones para manejar localStorage
const getStorageData = (key, defaultData) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultData;
  } catch (error) {
    console.error(`Error al leer ${key}:`, error);
    return defaultData;
  }
};

const setStorageData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`Error al guardar ${key}:`, error);
    return false;
  }
};

// Variables en memoria que se sincronizan con localStorage
let mockUsers = getStorageData('trustgo_users', defaultUsers);
let mockExpenses = getStorageData('trustgo_expenses', defaultExpenses);
let mockShipments = getStorageData('trustgo_shipments', []);

// Servicio de autenticación
export const authService = {
  // Registrar un nuevo usuario
  registerUser: async (userData) => {
    mockUsers = getStorageData('trustgo_users', defaultUsers);
    
    const existingUser = mockUsers.find(u => u.documento === userData.documento);
    if (existingUser) {
      throw new Error('El documento ya está registrado');
    }

    const newUser = {
      id: mockUsers.length + 1,
      role: userData.role || 'cliente',
      ...userData
    };

    mockUsers.push(newUser);
    setStorageData('trustgo_users', mockUsers);

    return {
      success: true,
      message: 'Usuario registrado exitosamente',
      user: newUser
    };
  },

  // Iniciar sesión
  loginUser: async (documento, password) => {
    mockUsers = getStorageData('trustgo_users', defaultUsers);
    const user = mockUsers.find(u => u.documento === documento);
    
    if (!user) {
      throw new Error('Usuario no encontrado');
    }

    return {
      success: true,
      message: 'Sesión iniciada exitosamente',
      user: {
        id: user.id,
        nombre: user.nombre,
        documento: user.documento,
        email: user.email,
        tipoDocumento: user.tipoDocumento,
        edad: user.edad,
        role: user.role || 'cliente'
      }
    };
  },

  getAllUsers: async () => {
    return getStorageData('trustgo_users', defaultUsers);
  },

  updateUserRole: async (userId, newRole) => {
    mockUsers = getStorageData('trustgo_users', defaultUsers);
    const userIndex = mockUsers.findIndex(u => u.id === userId);

    if (userIndex === -1) {
      throw new Error('Usuario no encontrado');
    }

    mockUsers[userIndex].role = newRole;
    setStorageData('trustgo_users', mockUsers);

    return {
      success: true,
      user: mockUsers[userIndex]
    };
  },

  deleteUser: async (userId) => {
    mockUsers = getStorageData('trustgo_users', defaultUsers);
    const userIndex = mockUsers.findIndex(u => u.id === userId);

    if (userIndex === -1) {
      throw new Error('Usuario no encontrado');
    }

    mockUsers.splice(userIndex, 1);
    setStorageData('trustgo_users', mockUsers);

    return {
      success: true
    };
  },

  createUserByAdmin: async (userData) => {
    mockUsers = getStorageData('trustgo_users', defaultUsers);
    
    const existingUser = mockUsers.find(u => u.documento === userData.documento);
    if (existingUser) {
      throw new Error('El documento ya está registrado');
    }

    const newUser = {
      id: Math.max(...mockUsers.map(u => u.id || 0), 0) + 1,
      role: userData.role,
      ...userData
    };

    mockUsers.push(newUser);
    setStorageData('trustgo_users', mockUsers);

    return {
      success: true,
      message: 'Usuario creado exitosamente',
      user: newUser
    };
  }
};

// Servicio de gastos
export const expenseService = {
  getUserExpenses: async (documento) => {
    mockExpenses = getStorageData('trustgo_expenses', defaultExpenses);
    return mockExpenses.filter(e => e.userId === documento);
  },

  addExpense: async (documento, expenseData) => {
    mockExpenses = getStorageData('trustgo_expenses', defaultExpenses);
    
    const newExpense = {
      id: Math.max(...mockExpenses.map(e => e.id || 0), 0) + 1,
      userId: documento,
      ...expenseData,
      createdAt: new Date().toISOString()
    };

    mockExpenses.push(newExpense);
    setStorageData('trustgo_expenses', mockExpenses);

    return {
      success: true,
      message: 'Gasto registrado exitosamente',
      expense: newExpense
    };
  },

  updateExpense: async (expenseId, updatedData) => {
    mockExpenses = getStorageData('trustgo_expenses', defaultExpenses);
    const expenseIndex = mockExpenses.findIndex(e => e.id === expenseId);
    
    if (expenseIndex === -1) {
      throw new Error('Gasto no encontrado');
    }

    mockExpenses[expenseIndex] = { ...mockExpenses[expenseIndex], ...updatedData };
    setStorageData('trustgo_expenses', mockExpenses);

    return {
      success: true,
      message: 'Gasto actualizado exitosamente',
      expense: mockExpenses[expenseIndex]
    };
  },

  deleteExpense: async (expenseId) => {
    mockExpenses = getStorageData('trustgo_expenses', defaultExpenses);
    const expenseIndex = mockExpenses.findIndex(e => e.id === expenseId);
    
    if (expenseIndex === -1) {
      throw new Error('Gasto no encontrado');
    }

    mockExpenses.splice(expenseIndex, 1);
    setStorageData('trustgo_expenses', mockExpenses);

    return {
      success: true,
      message: 'Gasto eliminado exitosamente'
    };
  },

  calculateTotalExpenses: async (documento) => {
    mockExpenses = getStorageData('trustgo_expenses', defaultExpenses);
    const expenses = mockExpenses.filter(e => e.userId === documento);
    return expenses.reduce((sum, expense) => sum + expense.valor, 0);
  },

  getExpensesByCategory: async (documento, categoria) => {
    mockExpenses = getStorageData('trustgo_expenses', defaultExpenses);
    return mockExpenses.filter(e => e.userId === documento && e.categoria === categoria);
  }
};

// Estados posibles de un envío
const shipmentStatuses = ['Recogido', 'En tránsito', 'En clasificación', 'Fuera para entrega', 'Entregado'];
const locations = ['Medellín - Centro', 'Medellín - Sabaneta', 'Medellín - La Estrella', 'Medellín - Envigado', 'Destinatario'];

// Servicio de envíos real
export const shipmentService = {
  // Crear un nuevo envío
  createShipment: async (documento, shipmentData) => {
    mockShipments = getStorageData('trustgo_shipments', []);
    
    const trackingNumber = `TG${Date.now()}${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
    
    const newShipment = {
      id: Math.max(...mockShipments.map(s => s.id || 0), 0) + 1,
      trackingNumber,
      userDocument: documento,
      status: 'Recogido',
      statusIndex: 0,
      assignedMessengerId: null,
      assignedMessengerName: null,
      ...shipmentData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      timeline: [
        {
          status: 'Recogido',
          location: 'Punto de recogida',
          timestamp: new Date().toISOString(),
          description: 'Tu paquete fue recogido exitosamente'
        }
      ]
    };

    mockShipments.push(newShipment);
    setStorageData('trustgo_shipments', mockShipments);

    return {
      success: true,
      message: 'Envío creado exitosamente',
      shipment: newShipment
    };
  },

  // Obtener envíos del usuario
  getUserShipments: async (documento) => {
    mockShipments = getStorageData('trustgo_shipments', []);
    return mockShipments.filter(s => s.userDocument === documento);
  },

  // Rastrear un envío específico
  trackShipment: async (trackingNumber) => {
    mockShipments = getStorageData('trustgo_shipments', []);
    const shipment = mockShipments.find(s => s.trackingNumber === trackingNumber);
    
    if (!shipment) {
      throw new Error('Número de rastreo no encontrado');
    }

    return {
      success: true,
      trackingNumber: shipment.trackingNumber,
      status: shipment.status,
      statusIndex: shipment.statusIndex,
      remitente: shipment.nombreRemitente,
      destinatario: shipment.nombreDestinatario,
      direccionDestino: shipment.direccionEntrega,
      descripcion: shipment.descripcionPaquete,
      peso: shipment.pesoPaquete,
      valor: shipment.valorDeclarado,
      timeline: shipment.timeline,
      createdAt: shipment.createdAt,
      updatedAt: shipment.updatedAt
    };
  },

  // Actualizar estado del envío (simular progreso)
  updateShipmentStatus: async (trackingNumber) => {
    mockShipments = getStorageData('trustgo_shipments', []);
    const shipmentIndex = mockShipments.findIndex(s => s.trackingNumber === trackingNumber);
    
    if (shipmentIndex === -1) {
      throw new Error('Envío no encontrado');
    }

    const shipment = mockShipments[shipmentIndex];
    
    // Avanzar al siguiente estado
    if (shipment.statusIndex < shipmentStatuses.length - 1) {
      shipment.statusIndex += 1;
      shipment.status = shipmentStatuses[shipment.statusIndex];
      
      const location = locations[shipment.statusIndex] || locations[locations.length - 1];
      shipment.timeline.push({
        status: shipment.status,
        location,
        timestamp: new Date().toISOString(),
        description: `Tu paquete está ${shipment.status.toLowerCase()}`
      });
      
      shipment.updatedAt = new Date().toISOString();
      setStorageData('trustgo_shipments', mockShipments);
    }

    return {
      success: true,
      shipment: mockShipments[shipmentIndex]
    };
  },

  assignShipmentToMessenger: async (trackingNumber, messengerId, messengerName) => {
    mockShipments = getStorageData('trustgo_shipments', []);
    const shipmentIndex = mockShipments.findIndex(s => s.trackingNumber === trackingNumber);

    if (shipmentIndex === -1) {
      throw new Error('Envío no encontrado');
    }

    mockShipments[shipmentIndex].assignedMessengerId = messengerId;
    mockShipments[shipmentIndex].assignedMessengerName = messengerName;
    mockShipments[shipmentIndex].updatedAt = new Date().toISOString();
    setStorageData('trustgo_shipments', mockShipments);

    return {
      success: true,
      shipment: mockShipments[shipmentIndex]
    };
  },

  getMessengerShipments: async (messengerId) => {
    mockShipments = getStorageData('trustgo_shipments', []);
    return mockShipments.filter(s => s.assignedMessengerId === messengerId);
  },

  // Obtener todos los envíos (para administrador)
  getAllShipments: async () => {
    return getStorageData('trustgo_shipments', []);
  }
};

// Servicio de rastreo (búsqueda pública)
export const trackingService = {
  trackShipment: async (trackingNumber) => {
    return shipmentService.trackShipment(trackingNumber);
  }
};

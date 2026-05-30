# TrustGO - Aplicación React de Envíos

Aplicación React modularizada para gestión de servicios de envío con funcionalidades de autenticación, gestión de gastos y rastreo de paquetes.

## Características Principales

### 1. **Autenticación de Usuarios** (HU05, HU06)
- ✅ Registro de nuevos usuarios con validación de datos
- ✅ Inicio de sesión con número de documento
- ✅ Persistencia de sesión usando localStorage
- ✅ Gestión de estado global con Context API

### 2. **Rutas Protegidas** (HU07)
- ✅ Dashboard privado solo para usuarios autenticados
- ✅ Redirección automática a login para rutas no autorizadas
- ✅ Componente ProtectedRoute para protección de vistas

### 3. **Gestión de Gastos** (HU08, HU09)
- ✅ Visualización de gastos registrados
- ✅ Formulario funcional para registrar nuevos gastos
- ✅ Edición y eliminación de gastos
- ✅ Categorización de gastos (Alimentación, Transporte, Compras, etc.)
- ✅ Cálculo automático de totales y promedios

### 4. **Funcionalidades Adicionales**
- ✅ Rastreo de envíos simulado
- ✅ Página de servicios con descripciones
- ✅ Formulario de contacto
- ✅ Formulario para envío de paquetes (ruta protegida)
- ✅ Cierre de sesión (HU10)

## Estructura del Proyecto

```
TrustGO-React/
├── src/
│   ├── components/         # Componentes reutilizables
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── FormComponents.jsx
│   │   └── ExpenseList.jsx
│   ├── pages/             # Páginas principales
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Services.jsx
│   │   ├── Tracking.jsx
│   │   ├── Contact.jsx
│   │   └── SendPackage.jsx
│   ├── context/           # Context API
│   │   └── AuthContext.jsx
│   ├── services/          # Servicios y datos simulados
│   │   └── userService.js
│   ├── styles/            # Estilos CSS modularizados
│   │   ├── global.css
│   │   ├── Navbar.css
│   │   ├── Footer.css
│   │   ├── FormComponents.css
│   │   ├── Auth.css
│   │   ├── Home.css
│   │   ├── Dashboard.css
│   │   ├── ExpenseList.css
│   │   ├── Services.css
│   │   ├── Tracking.css
│   │   ├── Contact.css
│   │   └── SendPackage.css
│   ├── App.jsx            # Componente principal con rutas
│   ├── main.jsx           # Punto de entrada
│   └── index.css          # Estilos base

├── package.json
└── vite.config.js
```

## Mapa de Rutas

### Rutas Públicas
- `/` - Página de inicio
- `/login` - Inicio de sesión
- `/register` - Registro de usuarios
- `/servicios` - Catálogo de servicios
- `/rastreo` - Rastreo de envíos
- `/contacto` - Formulario de contacto

### Rutas Protegidas (requieren autenticación)
- `/dashboard` - Panel de control del usuario
- `/envia` - Formulario para enviar paquetes

## Instalación y Ejecución

### Requisitos Previos
- Node.js (v14 o superior)
- npm (v6 o superior)

### Pasos de Instalación

1. **Navegar al directorio del proyecto**
```bash
cd TrustGO-React
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar servidor de desarrollo**
```bash
npm run dev
```

4. **Compilar para producción**
```bash
npm run build
```

## Tecnologías Utilizadas

- **React 18** - Librería de UI
- **React Router v6** - Enrutamiento dinámico
- **Context API** - Gestión de estado global
- **Vite** - Herramienta de construcción
- **CSS3** - Estilos responsivos
- **localStorage** - Persistencia de datos

## Validación de Formularios

### Características de Validación
- ✅ Campos requeridos no vacíos
- ✅ Validación de email con regex
- ✅ Validación de números (edad, teléfono, valores)
- ✅ Mensajes de error dinámicos
- ✅ Retroalimentación visual en campos con error

### Formularios Implementados
1. **Registro**: nombre, tipo documento, documento, edad, email
2. **Login**: documento, contraseña
3. **Gasto**: valor, descripción, fecha, categoría
4. **Contacto**: nombre, email, teléfono, asunto, mensaje
5. **Envío de Paquete**: datos remitente, destinatario, paquete

## Gestión de Estado

### AuthContext
Proporciona:
- `user` - Información del usuario logueado
- `loading` - Estado de carga
- `error` - Errores de autenticación
- `isAuthenticated` - Booleano de autenticación
- Funciones: `login()`, `register()`, `logout()`

### Estado Local con useState
- Cada página gestiona su propio estado de formularios
- Los gastos se almacenan y recuperan desde servicios

## Servicios (Mocks)

### userService.js
Contiene:
- `authService.registerUser()` - Registro de usuarios
- `authService.loginUser()` - Inicio de sesión
- `expenseService.getUserExpenses()` - Obtener gastos del usuario
- `expenseService.addExpense()` - Agregar nuevo gasto
- `expenseService.updateExpense()` - Actualizar gasto
- `expenseService.deleteExpense()` - Eliminar gasto
- `trackingService.trackShipment()` - Rastrear envío

## Protección de Rutas

### Componente ProtectedRoute
```jsx
<Route 
  path="/dashboard" 
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  } 
/>
```

**Lógica:**
1. Verifica si el usuario está autenticado
2. Si no está autenticado, redirige a `/login`
3. Si está autenticado, renderiza el componente protegido

## Persistencia de Datos

### localStorage
- `currentUser` - Datos del usuario actual
- `mockUsers` - Lista de usuarios registrados (simulada)
- `mockExpenses` - Lista de gastos (simulada)

## Usuarios de Prueba

Para probar la aplicación, usa estos datos:

| Documento | Nombre | Contraseña |
|-----------|--------|------------|
| 1234567890 | Juan Pérez | cualquiera* |
| 9876543210 | María García | cualquiera* |

*En la demostración, cualquier contraseña funciona

## Preparación para Momento 3 (Consumo de API Real)

El proyecto está diseñado para facilitar la integración con un backend real:

1. **Servicios Centralizados**: Los datos no están "quemados" en componentes
2. **Nombres de Atributos**: Se respetan los modelos del backend
3. **Estructura de Estado**: Preparada para useEffect y llamadas asíncronas
4. **Peticiones HTTP**: Fácil de agregar con fetch o axios

### Ejemplo de migración:
```javascript
// Antes (mock)
const expenses = await expenseService.getUserExpenses(documento);

// Después (con API real)
const expenses = await fetch(`/api/expenses?user=${documento}`)
  .then(res => res.json());
```

## Estándares de Desarrollo Aplicados

✅ **Componentes Funcionales**: Uso exclusivo de React Hooks
✅ **Modularización**: Componentes pequeños y reutilizables
✅ **Estructura Clara**: Separación de concerns (components, pages, services)
✅ **Validación**: Formularios sin datos vacíos
✅ **Retroalimentación Visual**: Mensajes de éxito y error
✅ **Responsivo**: Funciona en desktop y mobile

## Historial de Commits

Cada funcionalidad ha sido documentada con commits significativos:
- feat: autenticación implementada
- feat: protección de rutas
- feat: gestión de gastos
- style: estilos CSS modularizados
- etc.

## Próximas Mejoras

- [ ] Consumo de API REST real
- [ ] Autenticación con JWT
- [ ] Almacenamiento en base de datos
- [ ] Notificaciones en tiempo real
- [ ] Temas oscuro/claro
- [ ] Internacionalización

## Autor

Equipo de desarrollo - CESDE
Fecha: Abril 2024

## Licencia

Este proyecto es parte de la evaluación del Seminario de Integración.

# Express - Sistema de Gestión Integral

Sistema web completo para la gestión de órdenes de servicio, inventario, proyectos y clientes de la empresa Express. Diseñado para ser escalable, responsive y con soporte para dark/light mode.

## ✨ Características

### 1. **Dashboard Principal**
- Estadísticas en tiempo real
- Órdenes activas y productos
- Vista de órdenes recientes
- Alerta de stock bajo

### 2. **Gestión de Órdenes**
- Crear, editar y eliminar órdenes de servicio
- Filtrado por estado (Pendiente, En Proceso, Completado, Cancelado)
- Búsqueda avanzada
- Asignación de técnico
- Notas y comentarios

### 3. **Gestión de Inventario**
- Catálogo de artículos/productos
- Control de stock
- Alertas de stock bajo
- Categorización de productos
- Información de proveedores
- Precio unitario por artículo

### 4. **Gestión de Proyectos**
- Registro de obras y proyectos
- Seguimiento de estado (Planificación, En Ejecución, Completado, Suspendido)
- Presupuestos
- Detalles de materiales utilizados
- Ubicación y duración del proyecto

### 5. **Gestión de Clientes**
- Base de datos de clientes
- Información de contacto
- Dirección y localidad
- Departamento de ubicación
- Notas de cliente

### 6. **Temas (Light/Dark Mode)**
- Cambio dinámico de tema
- Persistencia en localStorage
- Interfaz clara y legible en ambos modos

## 🚀 Estructura del Proyecto

```
/redinternet
├── index.html                 # Dashboard Principal
├── orders.html               # Gestión de Órdenes
├── inventory.html            # Gestión de Inventario
├── projects.html             # Gestión de Proyectos
├── customers.html            # Gestión de Clientes
├── css/
│   └── styles.css           # Estilos con dark/light mode
├── js/
│   ├── main.js              # Lógica del Dashboard
│   ├── utils.js             # Funciones utilitarias globales
│   ├── api.js               # API y gestión de datos
│   └── pages/
│       ├── orders.js        # Lógica de Órdenes
│       ├── inventory.js     # Lógica de Inventario
│       ├── projects.js      # Lógica de Proyectos
│       └── customers.js     # Lógica de Clientes
└── README.md
```

## 💾 Almacenamiento de Datos

Los datos se almacenan en **localStorage** del navegador, permitiendo:
- ✅ Persistencia entre sesiones
- ✅ Sin necesidad de servidor backend
- ✅ Rapidez de acceso
- ✅ Privacidad local

Estructura de datos:
```json
{
  "orders": [],
  "inventory": [],
  "projects": [],
  "customers": []
}
```

## 🎨 Diseño y UX

### Colores por Tema

**Light Mode:**
- Fondo: Blanco (#ffffff)
- Texto: Negro (#1a1a1a)
- Acentos: Azul (#007bff)

**Dark Mode:**
- Fondo: Gris oscuro (#1e1e1e)
- Texto: Blanco (#f0f0f0)
- Acentos: Azul claro (#4a9eff)

### Componentes Principales
- **Sidebar**: Navegación principal con logo
- **Top Bar**: Búsqueda y acciones rápidas
- **Cards**: Contenedores de información
- **Tablas**: Listado de datos con acciones
- **Modales**: Formularios para crear/editar

## 🔧 Funcionalidades de Gestión

### Órdenes
- ID único automático
- Estados: Pendiente, En Proceso, Completado, Cancelado
- Búsqueda por: ID, tipo, producto, cliente
- Filtrado por estado
- Seguimiento de fechas

### Inventario
- Control de stock mínimo
- Alertas de stock bajo
- Búsqueda y categorización
- Precios por unidad
- Información de proveedor y ubicación

### Proyectos
- Estados: Planificación, En Ejecución, Completado, Suspendido
- Presupuesto y duración
- Detalles de materiales
- Ubicación con dirección completa

### Clientes
- Información de contacto completa
- Ubicación geográfica (Departamento/Localidad)
- Notas personalizadas
- Búsqueda rápida

## 📱 Responsive Design

El sistema es totalmente responsive para:
- 💻 Desktops (1200px+)
- 📱 Tablets (768px - 1199px)
- 📞 Móviles (480px - 767px)
- 📲 Ultra-móviles (< 480px)

## 🎯 Cómo Usar

### 1. Iniciar
1. Abrir `index.html` en un navegador moderno
2. El sistema cargará automáticamente con datos de ejemplo

### 2. Navegar
- Usar la barra lateral para acceder a diferentes módulos
- El botón de tema (☀️/🌙) en la esquina superior cambia light/dark mode

### 3. Crear Registros
- Hacer clic en "+ Nuevo" en cada sección
- Completar el formulario modal
- Hacer clic en "Guardar"

### 4. Editar Registros
- Hacer clic en el botón "✎ Editar" en la tabla
- Modificar los datos en el modal
- Hacer clic en "Guardar"

### 5. Eliminar Registros
- Hacer clic en el botón "🗑 Eliminar"
- Confirmar la acción en el diálogo

### 6. Buscar y Filtrar
- Usar la barra de búsqueda para búsqueda rápida
- Usar los filtros desplegables para resultados específicos

## 🔐 Notas de Seguridad

- Los datos se almacenan en localStorage (navegador local)
- Se recomienda usar HTTPS en producción
- Para datos sensibles, implementar backend seguro
- Validación en cliente (se recomienda validación en servidor también)

## 🌍 Idioma

El sistema está completamente en español con mensajes amigables.

## 🚢 Deployment

### Opción 1: Servidor Web Estático
```bash
# Copiar archivos a servidor web
cp -r /redinternet/* /var/www/html/express
```

### Opción 2: GitHub Pages
```bash
git push origin main
# Enable Pages en settings
```

### Opción 3: Desarrollo Local
```bash
# Con Python 3
python -m http.server 8000

# Con Node.js
npx http-server
```

## 🔄 Mejoras Futuras

- [ ] Backend con API REST
- [ ] Base de datos MySQL/PostgreSQL
- [ ] Autenticación de usuarios
- [ ] Reportes en PDF/Excel
- [ ] Integración con servicios de mapas
- [ ] Notificaciones por email
- [ ] Histórico de cambios
- [ ] Multibranch y multi-idioma

## 📄 Licencia

Uso privado para Express - 2026

## 👤 Soporte

Para reportar problemas o sugerencias, contactar al equipo de desarrollo.

---

**Hecho con ❤️ para Express**

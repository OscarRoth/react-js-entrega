# Reactiva - Tienda online de calzado

## Descripción del proyecto

Aplicación web de comercio electrónico desarrollada como entrega final del curso de React JS de Talento Tech 2026.

El proyecto permite consultar un catálogo de calzado, visualizar el detalle de los productos, realizar búsquedas dinámicas, gestionar un carrito de compras y administrar los productos mediante una interfaz protegida por autenticación.

La aplicación utiliza Firebase como servicio de autenticación y almacenamiento de datos.

## Tecnologías utilizadas

- React 19
- JavaScript
- Vite 8
- React Router DOM 7
- Firebase Authentication
- Cloud Firestore
- Google Analytics
- Context API
- CSS3
- ImgBB
- Git y GitHub
- Netlify
- React Bootstrap
- Bootstrap
- Styled Components
- React Icons
- React Helmet Async

## Funcionalidades

- Paginación automática de cuatro productos por página.
- Paginación integrada con el buscador dinámico.
- Grilla responsive mediante React Bootstrap.
- Estilos encapsulados mediante Styled Components.
- Iconos de navegación mediante React Icons.
- Títulos y metadatos dinámicos mediante React Helmet Async.

### Tienda pública

- Visualización del catálogo de productos almacenados en Firestore.
- Consulta individual del detalle de cada producto.
- Buscador dinámico por nombre.
- Incorporación y eliminación de productos del carrito.
- Vaciado completo del carrito.
- Cálculo automático del importe total.
- Simulación de finalización de compra.
- Navegación sin necesidad de autenticación.

### Autenticación

- Inicio de sesión mediante correo electrónico y contraseña.
- Registro de nuevos usuarios.
- Cierre de sesión.
- Protección de rutas administrativas.
- Gestión del estado de autenticación mediante Context API.
- Validación de formularios y mensajes de error.

### Panel administrativo

Implementación de operaciones CRUD sobre los productos almacenados en Cloud Firestore:

- **Create:** creación de productos.
- **Read:** consulta de productos.
- **Update:** modificación de productos.
- **Delete:** eliminación de productos.

El panel también incluye:

- Validación de formularios.
- Carga de imágenes mediante ImgBB.
- Confirmación previa a la eliminación de productos.
- Indicadores de carga.
- Manejo de errores.
- Conservación de la imagen existente durante la edición, cuando no se selecciona una nueva.

## Instalación y ejecución local

### Requisitos

- Node.js 24.12 o superior dentro de la rama 24.
- npm.
- Git.
- Un proyecto configurado en Firebase.

### Instalación

```bash
git clone https://github.com/OscarRoth/react-js-entrega.git
cd react-js-entrega
npm ci
```

### Configuración de Firebase

Crear un archivo `.env.local` en la raíz del proyecto con las siguientes variables:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
VITE_IMGBB_API_KEY=tu_api_key
```

Completar las variables con los valores correspondientes al proyecto de Firebase.

Habilitar Firebase Authentication mediante correo electrónico y contraseña, y crear una base de datos Cloud Firestore.

Los productos se almacenan en la colección `products`.

### Ejecución

```bash
npm run dev
```

La aplicación estará disponible, de manera predeterminada, en:

http://localhost:5173/

### Compilación para producción

```bash
npm run build
```

Los archivos generados se almacenan en el directorio `dist`.

### Vista previa de producción

```bash
npm run preview
```

## Estructura del proyecto

```text
src/
├── components/
│   ├── adminComponents/
│   ├── Cart/
│   ├── Footer/
│   ├── Header/
│   ├── Item/
│   ├── ItemDetail/
│   ├── ItemDetailContainer/
│   ├── ItemList/
│   ├── ItemListContainer/
│   ├── Login/
│   ├── Nav/
│   ├── ProtectedRoute/
│   ├── Register/
│   └── Spinner/
├── context/
├── firebase/
├── layouts/
├── services/
├── App.jsx
└── main.jsx
```

La arquitectura separa los componentes de presentación, la lógica de negocio, los contextos globales y los servicios de acceso a Firebase.

## Rutas principales

| Ruta | Funcionalidad |
|---|---|
| `/` | Catálogo de productos |
| `/product/:id` | Detalle del producto |
| `/cart` | Carrito de compras |
| `/admin/login` | Inicio de sesión |
| `/register` | Registro de usuarios |
| `/admin/dashboard` | Panel administrativo |
| `/admin/products` | Listado administrativo |
| `/admin/products/new` | Creación de productos |
| `/admin/products/edit/:id` | Modificación de productos |

## Acceso administrativo

Para la evaluación académica se utiliza la siguiente cuenta de prueba:

- **Usuario:** admin@admin.com
- **Contraseña:** admin123

Las rutas administrativas requieren autenticación.

## Aplicación y repositorio

- **Netlify:** https://magical-meerkat-b343c1.netlify.app/
- **GitHub:** https://github.com/OscarRoth/react-js-entrega

## Alcance del proyecto

La aplicación fue desarrollada con fines educativos. La finalización de compra es simulada y no incluye procesamiento de pagos reales.

El acceso administrativo se basa en la autenticación de usuarios, sin diferenciación de roles.

## Autor

**Norberto Oscar Roth**

Entrega final — React JS

Talento Tech 2026

## Agradecimientos

Proyecto desarrollado a partir de los contenidos, ejemplos y estructura de trabajo proporcionados por la docente Belén Romero durante el curso de React JS.
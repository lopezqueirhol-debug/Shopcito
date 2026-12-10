# Shopcito

Tienda en linea desarrollada como proyecto final de la materia Programacion Web. Incluye una API REST con Node.js, Express y MongoDB, y un frontend con React.

Los clientes pueden explorar el catalogo, agregar productos al carrito, realizar pedidos y consultar su historial. El administrador gestiona productos (con foto) y el estado de los pedidos desde un panel.

## Integrantes

| Integrante         | Matrícula  | Módulo encargado                        |
| :----------------- | :--------- | :-------------------------------------- |
| Stephen Reynoso    | 2025-2009  | Autenticación y usuarios                |
| Sebastian Ferreras | 2025-1987  | Productos y catálogo                    |
| Queirhol Lopez     | 20205-1986 | Carrito y pedidos                       |
| Yeudy Diaz         | 2025-2001  | Panel de administración y documentación |

## Tecnologias

**Backend:** Node.js, Express, MongoDB con Mongoose, JWT, bcryptjs, multer, arquitectura MVC.

**Frontend:** React con Vite y React Router.

## Estructura del proyecto

```text
shopcito/
├── README.md
├── CONTRIBUTING.md
├── .gitignore
├── backend/
│   ├── package.json
│   ├── .env.example
│   ├── seed.js
│   ├── uploads/
│   └── src/
│       ├── app.js
│       ├── config/
│       ├── models/        (M: esquemas de Mongoose)
│       ├── services/      (logica de negocio)
│       ├── controllers/   (C: logica de cada ruta)
│       ├── routes/        (URLs que llaman a los controladores)
│       ├── middlewares/   (JWT, roles, validaciones)
│       ├── views/         (V: formato de las respuestas JSON)
│       └── utils/         (clases y funciones de apoyo)
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    ├── dist/            (generado por npm run build, no se versiona)
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── components/
        ├── pages/
        ├── context/
        ├── services/
        │   └── api.js
        └── styles/
            └── global.css
```

## Requisitos previos

- Node.js 18 o superior
- MongoDB instalado localmente, o una cuenta en MongoDB Atlas
- Git

## Instalacion

```bash
git clone https://github.com/<su-usuario>/shopcito.git
cd shopcito
```

### 1. Configurar el backend

```bash
cd backend
npm install
cp .env.example .env
```

Abre `backend/.env` y ajusta los valores:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/shopcito
JWT_SECRET=cambia_esta_clave_secreta
```

### 2. Cargar datos de prueba

Con el `.env` configurado y MongoDB corriendo, ejecuta desde `backend/`:

```bash
npm run seed
```

Este comando borra los datos anteriores y crea productos de prueba, un administrador y un cliente.

### 3. Ejecutar el backend

```bash
npm run dev
```

Debe aparecer `MongoDB conectado` y `Servidor en http://localhost:5000`.

### 4. Ejecutar el frontend

En otra terminal, desde la raiz del proyecto:

```bash
cd frontend
npm install
npm run dev
```

Abre la URL que muestra Vite (normalmente `http://localhost:5173`).

## Credenciales de prueba

| Rol           | Correo               | Contrasena |
| :------------ | :------------------- | :--------- |
| Administrador | admin@shopcito.com   | admin123   |
| Cliente       | cliente@shopcito.com | cliente123 |

## Endpoints principales

| Metodo   | Ruta                   | Accion                           | Acceso  |
| :------- | :--------------------- | :------------------------------- | :------ |
| `POST`   | `/auth/registro`       | Registrar un cliente             | Publico |
| `POST`   | `/auth/login`          | Iniciar sesion                   | Publico |
| `GET`    | `/productos`           | Listar con busqueda y categoria  | Publico |
| `GET`    | `/productos/:id`       | Detalle de un producto           | Publico |
| `POST`   | `/productos`           | Crear un producto con foto       | Admin   |
| `PUT`    | `/productos/:id`       | Actualizar un producto           | Admin   |
| `DELETE` | `/productos/:id`       | Eliminar un producto             | Admin   |
| `POST`   | `/pedidos`             | Crear un pedido desde el carrito | Cliente |
| `GET`    | `/pedidos/mis-pedidos` | Historial del cliente            | Cliente |
| `GET`    | `/pedidos`             | Listar todos los pedidos         | Admin   |
| `PUT`    | `/pedidos/:id/estado`  | Cambiar el estado de un pedido   | Admin   |
| `GET`    | `/admin/resumen`       | Resumen de productos y usuarios  | Admin   |

## Contribuir

Las reglas de trabajo del equipo (ramas, commits y Pull Requests) estan en [CONTRIBUTING.md](CONTRIBUTING.md).

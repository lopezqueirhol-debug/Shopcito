# Guia de contribucion

Esta guia define como trabajamos en Shopcito: ramas, commits, Pull Requests y convenciones de nombres. Todos los integrantes deben seguirla.

## Idioma

| Que                                                      | Idioma                                                  |
| :------------------------------------------------------- | :------------------------------------------------------ |
| Codigo, carpetas, archivos, variables, funciones, clases | Ingles                                                  |
| Rutas de la API                                          | Español, segun la especificacion del proyecto           |
| Documentacion (README, CONTRIBUTING, plantilla de PR)    | Español sin tildes (se permite la ñ cuando corresponda) |
| Mensajes de commit                                       | Español sin tildes (se permite la ñ cuando corresponda) |
| Mensajes que ve el usuario en la interfaz                | Español sin tildes (se permite la ñ cuando corresponda) |

Nombres de funciones, variables, clases y archivos siempre en ingles, aunque describan el dominio (por ejemplo `connectDB`, no `conectarDB`). Solo los mensajes visibles, los commits y la documentacion van en espanol.
Ejemplos: `productController.js`, `getProducts()`, `class Order`, `/productos` (ruta de la API), `Contraseña incorrecta` (mensaje visible al usuario).

## Estilo de codigo

- Todas las sentencias terminan con punto y coma `;`.
- Usar comillas simples `'` para cadenas de texto. Las comillas dobles `"` solo se usan dentro de JSON (`package.json`) y en el archivo `.env`.
- Indentacion de 2 espacios.
- Se formatea automaticamente con Prettier al guardar.

Ejemplo correcto:

```javascript
const mongoose = require('mongoose');

const conectarDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
};
```

Ejemplo incorrecto:

```javascript
const mongoose = require('mongoose');
```

## Ramas

| Rama                     | Uso                                              |
| :----------------------- | :----------------------------------------------- |
| `main`                   | Version estable, solo recibe cambios desde `dev` |
| `dev`                    | Rama de integracion del equipo                   |
| `feat/<area>-<modulo>`   | Nueva funcionalidad de cada integrante           |
| `fix/<descripcion>`      | Correccion de un error                           |
| `chore/<descripcion>`    | Configuracion, dependencias o estructura         |
| `docs/<descripcion>`     | Cambios en documentacion                         |
| `refactor/<descripcion>` | Cambio de codigo sin alterar el comportamiento   |
| `style/<descripcion>`    | Cambios de formato sin alterar la logica         |

Reglas:

- El prefijo de la rama debe coincidir con el tipo de los commits que contiene.
- Usa minusculas y guiones, sin tildes ni espacios: `fix/token-expirado`, no `Fix/Token Expirado`.
- Una rama por tarea. Si una tarea termina, abre su PR y crea otra rama para la siguiente.

Ejemplos de ramas de trabajo:

- `feat/auth-backend`
- `feat/productos-backend`
- `feat/pedidos-backend`
- `feat/admin-frontend`
- `fix/validacion-stock`
- `chore/configurar-eslint`
- `docs/actualizar-readme`

Cada integrante crea su rama desde `dev` actualizado:

```bash
git checkout dev
git pull origin dev
git checkout -b feat/auth-backend
```

## Commits

Formato: `tipo: descripcion`, en espanol sin tildes, en modo imperativo (se permite la ñ cuando corresponda) .

| Tipo       | Uso                                            |
| :--------- | :--------------------------------------------- |
| `feat`     | Nueva funcionalidad                            |
| `fix`      | Correccion de un error                         |
| `chore`    | Configuracion, dependencias o estructura       |
| `docs`     | Cambios en documentacion                       |
| `refactor` | Cambio de codigo sin alterar el comportamiento |
| `style`    | Cambios de formato sin alterar la logica       |

Reglas:

- Un commit por proceso atomico (por ejemplo, instalar dependencias en un commit y crear un modelo es otro).
- Mensaje corto y claro, maximo 72 caracteres.
- Sin tildes en el mensaje.

Ejemplos:

```bash
git add package.json; git commit -m "chore: instalar dependencias de produccion del backend"
git add backend/src/models/Usuario.js; git commit -m "feat: agregar modelo de usuario"
git add backend/src/middlewares/auth.js; git commit -m "fix: validar expiracion del token JWT"
git add README.md; git commit -m "docs: actualizar instrucciones de instalacion"
```

## Pull Requests

Flujo de trabajo:

1. Crea tu rama desde `dev`.
2. Haz commits atomicos en tu rama.
3. Antes de abrir el PR, verifica que tu rama compile y arranque:
   - Backend: `npm run dev` sin errores.
   - Frontend: `npm run build` sin errores.
4. Abre un PR de tu rama hacia `dev`.
5. Llena la plantilla de PR completa.
6. Un miembro del equipo revisa y aprueba.
7. Se hace merge solo si se cumplen las condiciones de la siguiente seccion.

### Condiciones para hacer merge a `dev`

- Sin conflictos.
- Sin errores en la consola del navegador ni en la terminal del servidor.
- El proyecto compila y arranca.
- Al menos un miembro del equipo aprueba el PR.

### Paso de `dev` a `main`

- `dev` debe estar limpio despues de integrar todas las ramas de trabajo: cumple todas las condiciones anteriores.
- Se abre un PR de `dev` hacia `main`.
- Requiere aprobacion de al menos un miembro del equipo.

`main` solo recibe versiones ya validadas.

## Plantilla de Pull Request

La plantilla esta en `.github/pull_request_template.md` y se llena en cada PR. Incluye: descripcion, tipo de cambio, como probar, checklist de condiciones y capturas si aplica.

## Estructura y nombres

- Backend: `src/` contiene `config`, `models`, `services`, `controllers`, `routes`, `middlewares`, `views` y `utils`. `uploads/` y `seed.js` quedan en la raiz de `backend/`.
- `services/` concentra la logica de negocio y `utils/` las clases y funciones de apoyo. Los controladores solo reciben la peticion y responden.
- Frontend: `src/` contiene `components`, `pages`, `context`, `services` y `styles`.
- Modelos, controladores, rutas y vistas con sufijo claro: `Usuario.js`, `productController.js`, `pedidoRoutes.js`, `usuarioView.js`.
- Variables, funciones y clases en ingles con `camelCase` (variables y funciones) y `PascalCase` (clases y componentes de React).
- Variables de entorno en `UPPER_SNAKE_CASE`: `MONGODB_URI`, `JWT_SECRET`.

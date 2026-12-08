# Explorador de arte · API

Back-end del proyecto final del bootcamp de Desarrollo Web de TripleTen. Esta API registra usuarios, inicia sesión con JWT y guarda las obras del Museo Metropolitano de Arte que cada usuario marca como favoritas.

**API desplegada:** https://api.art-explorer.34-46-37-95.sslip.io
**Front-end:** https://art-explorer.34-46-37-95.sslip.io ([repositorio](https://github.com/VictorPlvc/art-explorer-frontend))

## Rutas

| Método | Ruta | Descripción | Autorización |
| --- | --- | --- | --- |
| POST | `/signup` | Crea un usuario con `email`, `password` y `name`. | No |
| POST | `/signin` | Devuelve un JWT válido por 7 días. | No |
| GET | `/users/me` | Devuelve el correo y el nombre del usuario conectado. | Sí |
| GET | `/artworks` | Devuelve las obras guardadas por el usuario. | Sí |
| POST | `/artworks` | Guarda una obra (`keyword`, `objectId`, `title`, `artist`, `date`, `image`, `link`). | Sí |
| DELETE | `/artworks/:artworkId` | Elimina una obra guardada. Solo su propietario puede hacerlo. | Sí |

Las rutas protegidas esperan el encabezado `Authorization: Bearer <token>`.

## Funcionamiento

- **Modelos:** `user`, con correo único y validado, contraseña guardada como hash con bcrypt y oculta con `select: false`, y nombre de 2 a 30 caracteres; `artwork`, con propietario oculto e índice único por usuario y obra.
- **Validación:** se hace antes de los controladores con Celebrate/Joi, en `middlewares/validation.js`.
- **Errores:**
  - Clases propias en `errors/`, con un manejador centralizado en `middlewares/errorHandler.js`.
  - Códigos 400, 401, 403, 404, 409 y 500, siempre con un único campo `message`.
- **Registros:** `request.log` (todas las solicitudes) y `error.log` (errores), en formato JSON y fuera del repositorio.
- **Seguridad:** Helmet, CORS limitado a los orígenes del front-end y un limitador de solicitudes por IP en `middlewares/rateLimiter.js`.
- **Configuración:** `config.js` (MongoDB y clave de desarrollo) y `utils/constants.js` (mensajes y valores fijos).

## Ejecutar localmente

Requisitos: Node.js 18 o posterior y MongoDB en `mongodb://127.0.0.1:27017`.

```sh
npm install
npm run dev     # con recarga automática (nodemon)
npm start       # sin recarga automática
npm run lint
```

El servidor escucha en `http://localhost:3000`. En desarrollo no hace falta el archivo `.env`.

## Producción

El servidor necesita un archivo `.env` (que no se sube al repositorio) con estas variables:

```
NODE_ENV=production
JWT_SECRET=<clave aleatoria de al menos 32 caracteres>
MONGODB_URI=mongodb://127.0.0.1:27017/artexplorerdb
PORT=3002
FRONTEND_ORIGINS=https://art-explorer.34-46-37-95.sslip.io
```

Está desplegado en Google Cloud con PM2, NGINX como proxy inverso en el subdominio `api.` y HTTPS de Let's Encrypt.

## Tecnologías

Node.js, Express, MongoDB, Mongoose, bcryptjs, jsonwebtoken, Celebrate/Joi, validator, Helmet, CORS, express-rate-limit, dotenv, ESLint (Airbnb), nodemon.

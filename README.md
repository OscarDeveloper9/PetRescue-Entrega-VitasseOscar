# 🐾 PetRescue — AdoptMe API

API REST para gestión de adopciones de mascotas. Construida con **Node.js**, **Express** y **MongoDB**.

---

## 🐳 Imagen Docker en DockerHub

La imagen del proyecto está disponible públicamente en DockerHub:

**[https://hub.docker.com/r/oscarvita/petrescue-adoptme](https://hub.docker.com/r/tuusuario/petrescue-adoptme)**

---

## 🚀 Cómo ejecutar el proyecto con Docker

### Requisitos previos

- [Docker](https://docs.docker.com/get-docker/) instalado
- Una instancia de **MongoDB** accesible (local o Atlas)

---

### Opción 1 — Usar la imagen de DockerHub (recomendado)

```bash
docker pull tuusuario/petrescue-adoptme:latest

docker run -d \
  --name petrescue \
  -p 8080:8080 \
  -e MONGO_URL=mongodb://host.docker.internal:27017/petrescue \
  -e JWT_SECRET=tu_secreto_jwt \
  -e JWT_EXPIRES_IN=1h \
  tuusuario/petrescue-adoptme:latest
```

La API estará disponible en: **http://localhost:8080**

---

### Opción 2 — Construir la imagen localmente

```bash
# 1. Clonar el repositorio
git clone https://github.com/tuusuario/petrescue.git
cd petrescue

# 2. Construir la imagen
docker build -t petrescue-adoptme .

# 3. Ejecutar el contenedor
docker run -d \
  --name petrescue \
  -p 8080:8080 \
  -e MONGO_URL=mongodb://host.docker.internal:27017/petrescue \
  -e JWT_SECRET=tu_secreto_jwt \
  petrescue-adoptme
```

---

### Opción 3 — Docker Compose (con MongoDB incluido)

```bash
docker compose up -d
```

El archivo `docker-compose.yml` levanta la API junto a una instancia de MongoDB.

---

## 🔧 Variables de entorno

| Variable         | Descripción                          | Default |
| ---------------- | ------------------------------------ | ------- |
| `PORT`           | Puerto en que escucha el servidor    | `8080`  |
| `MONGO_URL`      | URI de conexión a MongoDB            | —       |
| `JWT_SECRET`     | Clave secreta para firmar tokens JWT | —       |
| `JWT_EXPIRES_IN` | Tiempo de expiración del token JWT   | `1h`    |

---

## 📚 Endpoints disponibles

| Método | Ruta                       | Descripción                  |
| ------ | -------------------------- | ---------------------------- |
| GET    | `/api/adoptions`           | Obtener todas las adopciones |
| GET    | `/api/adoptions/:aid`      | Obtener adopción por ID      |
| POST   | `/api/adoptions/:uid/:pid` | Crear una adopción           |
| GET    | `/api/users`               | Obtener todos los usuarios   |
| GET    | `/api/users/:uid`          | Obtener usuario por ID       |
| PUT    | `/api/users/:uid`          | Actualizar usuario           |
| DELETE | `/api/users/:uid`          | Eliminar usuario             |
| GET    | `/api/pets`                | Obtener todas las mascotas   |
| GET    | `/api/sessions/current`    | Usuario en sesión actual     |
| POST   | `/api/sessions/login`      | Iniciar sesión               |
| GET    | `/apidocs`                 | Documentación Swagger UI     |

---

## 🧪 Ejecutar Tests

Los tests funcionales cubren todos los endpoints de `adoption.router.js`:

```bash
# Asegúrate de tener el servidor corriendo en localhost:8080
npm test
```

Los tests verifican:

- `GET /api/adoptions` — lista completa
- `GET /api/adoptions/:aid` — por ID (éxito y errores 404)
- `POST /api/adoptions/:uid/:pid` — creación (éxito, usuario no encontrado, mascota no encontrada, mascota ya adoptada)

---

## 📖 Documentación Swagger

Con el servidor en ejecución, accede a la documentación interactiva en:

```
http://localhost:8080/apidocs
```

---

## 🏗️ Estructura del proyecto

```
src/
├── app.js                  # Servidor Express principal
├── config/
│   └── swagger.js          # Configuración Swagger
├── controllers/            # Lógica de cada módulo
├── dao/                    # Acceso a datos (MongoDB)
│   └── models/             # Modelos Mongoose
├── docs/
│   └── users.yaml          # Documentación Swagger - Users
├── middlewares/            # Middlewares (errorHandler, etc.)
├── repository/             # Patrón repositorio
├── routes/                 # Definición de rutas
├── services/               # Servicios de negocio
├── test/
│   └── adoptions.test.js   # Tests funcionales adoptions
└── utils/                  # Utilidades (logger, uploader)
```

---

## 🐳 Subir imagen a DockerHub

```bash
# Autenticarse en DockerHub
docker login

# Etiquetar la imagen
docker tag petrescue-adoptme tuusuario/petrescue-adoptme:latest

# Subir al registro
docker push tuusuario/petrescue-adoptme:latest
```

---

_Proyecto desarrollado como entrega final del curso Backend — AdoptMe / PetRescue._

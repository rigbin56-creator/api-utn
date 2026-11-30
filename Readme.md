# API UTN - Films

API REST desarrollada con Node.js, Express y MongoDB para la gestión de películas. Incluye autenticación de usuarios mediante JWT, validación de datos, gestión de errores y operaciones CRUD completas.

---

## Tecnologías utilizadas

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- Zod
- dotenv
- cors
- nodemailer

---

## Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/rigbin56-creator/api-utn.git
```

### 2. Ingresar al proyecto

```bash
cd api-utn
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar variables de entorno

Crear un archivo `.env` tomando como referencia `.env.example`.

Ejemplo:

```env
PORT=3000

URI_DB=mongodb+srv://usuario:password@cluster.mongodb.net/films

JWT_SECRET=mi_clave_secreta

GMAIL_USER=correo@gmail.com
GMAIL_PASS=contraseña_o_app_password
```

### 5. Ejecutar el proyecto

Modo desarrollo:

```bash
npm run dev
```

Modo producción:

```bash
npm start
```

---

## Estructura del proyecto

```text
src/
│
├── config/
├── constants/
├── controllers/
├── middleware/
├── models/
├── routes/
├── utils/
├── validators/
│
└── index.js
```

---

## Autenticación

La API utiliza JWT para proteger las rutas de películas.

### Registro

POST `/users/register`

Ejemplo:

```json
{
  "name": "Matheo",
  "email": "matheo@gmail.com",
  "password": "123456"
}
```

---

### Login

POST `/users/login`

Ejemplo:

```json
{
  "email": "usuario@gmail.com",
  "password": "123456"
}
```

Respuesta:

```json
{
  "success": true,
  "data": {
    "token": "JWT_TOKEN"
  }
}
```

---

## Uso del token

Enviar el token en los headers:

```http
Authorization: Bearer JWT_TOKEN
```

---

# Endpoints

## Usuarios

### Obtener usuarios

GET `/users`

### Registrar usuario

POST `/users/register`

### Iniciar sesión

POST `/users/login`

---

## Películas

> Todas estas rutas requieren autenticación JWT.

### Obtener todas las películas

GET `/films`

### Buscar películas

GET `/films/search`

Parámetros disponibles:

- title
- genre
- year
- yearFrom
- yearTo
- results
- offset

Ejemplo:

```http
GET /films/search?genre=acción&yearFrom=2000&yearTo=2025
```

### Crear película

POST `/films`

```json
{
  "title": "Interstellar",
  "year": 2014,
  "genre": "ciencia ficción"
}
```

### Actualizar película

PATCH `/films/:id`

```json
{
  "title": "Interstellar Extended"
}
```

### Eliminar película

DELETE `/films/:id`

---

## Validaciones

### Películas

- Título obligatorio.
- Máximo 150 caracteres.
- Año válido.
- Género permitido.

### Usuarios

- Nombre mínimo 3 caracteres.
- Email válido.
- Contraseña mínima de 6 caracteres.

---

## Manejo de errores

La API implementa:

- Validaciones con Zod.
- Validaciones de ObjectId.
- Respuestas estandarizadas.
- Middleware global de errores.
- Notificaciones por email mediante Nodemailer.

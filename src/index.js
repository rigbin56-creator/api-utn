
import express from "express"
import cors from "cors"
import nodemailer from "nodemailer"
import { filmsRouter } from "./routes/filmsRouter.js"
import { connectMongoDb } from "./config/connectMongoDb.js"
import { usersRouter } from "./routes/usersRouter.js"
import { authMiddleware } from "./middleware/authMiddleware.js"
import dotenv from "dotenv"

dotenv.config()

const PORT = process.env.PORT || 3000
const URI_DB = process.env.URI_DB
const GMAIL_USER = process.env.GMAIL_USER
const GMAIL_PASS = process.env.GMAIL_PASS

// Configurar el servicio de autenticación del email
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: GMAIL_USER,
    pass: GMAIL_PASS
  }
})

// Función para enviar un email cuando ocurre un error
const sendErrorEmail = async (err, req) => {
  await transporter.sendMail({
    from: `"Alertas API" <${GMAIL_USER}>`,
    to: GMAIL_USER,
    subject: `🚨 Error en la API: ${err.message}`,
    html: `
      <h2>Se detectó un error</h2>
      <p><b>Fecha:</b> ${new Date().toLocaleString("es-AR")}</p>
      <p><b>Ruta:</b> ${req.method} ${req.originalUrl}</p>
      <p><b>Mensaje:</b> ${err.message}</p>
      <pre>${err.stack}</pre>
    `
  })
}

// Middleware para manejar errores
const errorMailMiddleware = (err, req, res, next) => {
  console.log(err)

  sendErrorEmail(err, req).catch(mailError => {
    console.error("No se pudo enviar el email de error", mailError.message)
  })

  if (res.headersSent) return next(err)

  res.status(err.status || 500).json({
    error: "Error interno del servidor"
  })
}

const app = express()

app.use(express.json())
app.use(cors())

// Ruta principal para comprobar el estado de la API
app.get("/", (req, res) => {
  try {
    res.json({
      status: {
        ok: true,
        description: "All Systems Operational"
      }
    })
  } catch (error) {
    res.status(500).json({
      error: "Nuestros servicios están caídos"
    })
  }
})

// Rutas de la API
app.use("/films", authMiddleware, filmsRouter)
app.use("/users", usersRouter)

// Ruta para recursos inexistentes
app.use((req, res) => {
  res.status(404).json({
    error: "No se encuentra el recurso"
  })
})

// Middleware para capturar errores
app.use(errorMailMiddleware)

app.listen(PORT, () => {
  console.log("MongoDB Conectado")
  connectMongoDb(URI_DB)
  console.log(`Servidor en escucha en el puerto http://localhost:${PORT}`)
})

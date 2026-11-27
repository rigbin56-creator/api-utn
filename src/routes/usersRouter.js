import { Router } from "express"
import { getUsers, registerUser, loginUser } from "../controllers/usersController.js"

const usersRouter = Router()

usersRouter.get("/", getUsers)

//  resgister
usersRouter.post("/register", registerUser)

usersRouter.post("/login", loginUser)

export { usersRouter }
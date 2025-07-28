
import { Router } from "express"

import * as userController from "../Controller/UserController/index"
import { ensureAuthenticated } from "../Middleware/EnsureAutheticated"
import { CreateVerifyToken } from "../../Providers/Jwt/CreateVerifyToken"
import { verifyUserAuthorization } from "../Middleware/VerifyUserAuthorization"

const verifyToken = new CreateVerifyToken()

const userRoutes = Router()

userRoutes.get("/api/user", ensureAuthenticated(verifyToken), userController.indexUserController.index.bind(userController.indexUserController))

userRoutes.post("/api/user", userController.createUserController.create.bind(userController.createUserController))

userRoutes.put("/api/user/:id", ensureAuthenticated(verifyToken), verifyUserAuthorization(['admin']), userController.updateUserController.update.bind(userController.updateUserController))

userRoutes.put("/api/user/update", ensureAuthenticated(verifyToken), verifyUserAuthorization(['admin', 'employee', 'client']), userController.updateUserSpecificController.updateSpecific.bind(userController.updateUserSpecificController))

userRoutes.delete("/api/user/:id", ensureAuthenticated(verifyToken), verifyUserAuthorization(['admin']), userController.deleteUserController.delete.bind(userController.deleteUserController))

userRoutes.delete("/api/user/delete", ensureAuthenticated(verifyToken), verifyUserAuthorization(['admin', 'employee', 'client']), userController.deleteUserSpecificController.deleteSpecific.bind(userController.deleteUserSpecificController))

export { userRoutes }
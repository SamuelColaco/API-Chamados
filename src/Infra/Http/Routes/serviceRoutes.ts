
import { Router } from "express"

import * as serviceController from "../Controller/ServiceController/index"
import { ensureAuthenticated } from "../Middleware/EnsureAutheticated"
import { CreateVerifyToken } from "../../Providers/Jwt/CreateVerifyToken"
import { verifyUserAuthorization } from "../Middleware/VerifyUserAuthorization"

const verifyToken = new CreateVerifyToken()
const serviceRoutes = Router()

serviceRoutes.get("/api/service", ensureAuthenticated(verifyToken), verifyUserAuthorization(['admin', 'employee', 'client']), serviceController.indexServiceController.index.bind(serviceController.indexServiceController))

serviceRoutes.post("/api/service/:employeeId", ensureAuthenticated(verifyToken), verifyUserAuthorization(['admin']), serviceController.createServiceController.create.bind(serviceController.createServiceController))

serviceRoutes.put("/api/service/:id", ensureAuthenticated(verifyToken), verifyUserAuthorization(['admin']), serviceController.updateServiceController.update.bind(serviceController.updateServiceController))

serviceRoutes.delete("/api/service/:id", ensureAuthenticated(verifyToken), verifyUserAuthorization(['admin']), serviceController.deleteServiceController.delete.bind(serviceController.deleteServiceController))

export { serviceRoutes }

import { Router } from "express"

import * as callController from "../Controller/CallController/index"
import { ensureAuthenticated } from "../Middleware/EnsureAutheticated"
import { CreateVerifyToken } from "../../Providers/Jwt/CreateVerifyToken"
import { verifyUserAuthorization } from "../Middleware/VerifyUserAuthorization"

const verifyToken = new CreateVerifyToken()
const callRoutes = Router()

callRoutes.get("/api/call", ensureAuthenticated(verifyToken), verifyUserAuthorization(['admin', 'employee']), callController.indexCallController.index.bind(callController.indexCallController))


callRoutes.get("/api/call/details/:id", ensureAuthenticated(verifyToken), verifyUserAuthorization(["admin", "employee", "client"]), callController.indexCallByIdController.indexById.bind(callController.indexCallByIdController))


callRoutes.get("/api/call/user/:employeeId", ensureAuthenticated(verifyToken), verifyUserAuthorization(['admin', 'employee']), callController.indexCallByEmployeeController.indexByEmployee.bind(callController.indexCallByEmployeeController))


callRoutes.get("/api/call/user/client/:clientId", ensureAuthenticated(verifyToken), verifyUserAuthorization(['admin', 'employee', 'client']), callController.indexCallByClientController.indexByClient.bind(callController.indexCallByClientController))


callRoutes.get("/api/call/service/:serviceId", ensureAuthenticated(verifyToken), verifyUserAuthorization(['admin', 'employee']), callController.indexCallByServiceController.indexByService.bind(callController.indexCallByServiceController))

callRoutes.post("/api/call/:employeeId/:clientId/:serviceId", ensureAuthenticated(verifyToken), verifyUserAuthorization(['admin', 'client']), callController.createCallController.create.bind(callController.createCallController))

callRoutes.put("/api/call/:id", ensureAuthenticated(verifyToken), verifyUserAuthorization(['admin', 'employee']), callController.updateCallController.update.bind(callController.updateCallController))

callRoutes.delete("/api/call/:id", ensureAuthenticated(verifyToken), verifyUserAuthorization(['admin', 'employee']), callController.deleteCallController.delete.bind(callController.deleteCallController))

export { callRoutes }
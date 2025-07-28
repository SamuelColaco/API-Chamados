

import { Router } from 'express';

import * as sessionController from "../Controller/SessionController/index"

const sessionRoutes = Router()

sessionRoutes.post("/api/session", sessionController.createSessionController.session.bind(sessionController.createSessionController))

export { sessionRoutes }

import "express-async-errors"
import express from "express"
import { errorHandling } from "./Infra/Http/Middleware/ErrorHandling"
import { userRoutes } from "./Infra/Http/Routes/userRoutes"
import { serviceRoutes } from "./Infra/Http/Routes/serviceRoutes"
import { callRoutes } from "./Infra/Http/Routes/callRoutes"
import { sessionRoutes } from "./Infra/Http/Routes/sessionRoutes"

import cors from "cors"


const app = express()

app.use(cors())

app.use(express.json())

app.use(userRoutes)
app.use(serviceRoutes)
app.use(callRoutes)
app.use(sessionRoutes)

app.use(errorHandling)



export { app }
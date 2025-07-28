import z from "zod";
import { CreateSessionUseCase } from "../../../../UseCases/SessionUseCase/CreateSessionUseCase";

import { Request, Response } from "express";

export class CreateSessionController {
    constructor(
        private createSessionUseCase: CreateSessionUseCase
    ){}

    async session(req: Request, res: Response){

        const bodySchema = z.object({

            email: z.string().email(),
            password: z.string().min(6, { message: "Password must be at least 6 characters long" })

        })

        const { email, password } = bodySchema.parse(req.body)

        const token = await this.createSessionUseCase.execute({ email, password })

        res.status(201).json({ token: token })
    }
}
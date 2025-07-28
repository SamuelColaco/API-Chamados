import z from "zod"
import { DeleteSpecificUseCase } from "../../../../../../UseCases/UserUseCase/UserSpecificUseCase/DeleteSpecificUseCase/DeleteSpecificUseCase"
import { Request, Response } from "express"

export class DeleteUserSpecificController {
    constructor(
        private deleteSpecificUseCase: DeleteSpecificUseCase
    ){}

    async deleteSpecific(req: Request, res: Response) {
        
        const userSchema = z.object({
            id: z.string().uuid()
        })

        const { id } = userSchema.parse(req.user?.id)

        const bodySchema = z.object({
            email: z.string().email()
        })

        const { email } = bodySchema.parse(req.body)

        await this.deleteSpecificUseCase.execute({ id, email })

        return res.status(200).json({ message: "User deleted successfully" })
    }
}
import z from "zod";
import { IndexCallByEmployeeUseCase } from "../../../../../UseCases/CallUseCase/IndexCallByEmployeeUseCase/IndexCallByEmployeeUseCase";

import { Request, Response } from "express";

export class IndexCallByEmployeeController{
    constructor(
        private indexCallByEmployeeUseCase: IndexCallByEmployeeUseCase
    ){}

    async indexByEmployee(req: Request, res: Response){

        const paramSchema = z.object({
            employeeId: z.string().uuid()
        })

        const { employeeId } = paramSchema.parse(req.params)


       const callByEmployee =  await this.indexCallByEmployeeUseCase.execute({ employeeId })

        res.status(200).json(callByEmployee.length > 0 ? callByEmployee : "No calls found for this employee")
    }
}
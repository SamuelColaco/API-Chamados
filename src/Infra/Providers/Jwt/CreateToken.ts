
import { ITokenProvider } from "../../../Domain/Interfaces/ITokenProvider";

import jwt from "jsonwebtoken"

export class CreateToken implements ITokenProvider{
    private secret = process.env.AUTH_SECRET || "secret"
    private expiresIn = "1d"

    generateToken(payload: Record<string, unknown>, options?: { subject: string; }): string {

        return jwt.sign(payload, this.secret, {
            subject: options?.subject,
            expiresIn: this.expiresIn
        })                          
    }
}
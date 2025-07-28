import { JwtPayload, verify } from "jsonwebtoken";
import { IVerifyToken } from "../../../Domain/Interfaces/IVerifyToken";

export class CreateVerifyToken implements IVerifyToken{
    private secret = process.env.AUTH_SECRET || "secret"

    verify(authHeaderToken: string): string | JwtPayload {
        
        return verify(authHeaderToken, this.secret)
    }
}

import { Request, Response, NextFunction } from 'express';
import { AppError } from '../../../Utils/AppError';
import { IVerifyToken } from '../../../Domain/Interfaces/IVerifyToken';


export function ensureAuthenticated(verifyToken: IVerifyToken){
    
    return (req: Request, res: Response, next: NextFunction) => {

        interface TokenPayload {
            role: string,
            sub: string
        }
    
        const authHeader = req.headers.authorization
    
        if(!authHeader){
            throw new AppError("Not autheticated", 401)
        }
    
        const authHeaderTokenWithoutBearer = authHeader.slice(7)

        const { role, sub: userId} = verifyToken.verify(authHeaderTokenWithoutBearer) as TokenPayload

        req.user = {
            id: userId,
            role
        }

        return next()
    }




}
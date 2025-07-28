import { hash } from "bcrypt";
import { IHashGenerator } from "../../../Domain/Interfaces/IHashGenerator";

export class CreateBcryptHash implements IHashGenerator{
    async hash(password: string): Promise<string> {
        const passwordHash =  await hash(password, 8)

        return passwordHash
    }
}
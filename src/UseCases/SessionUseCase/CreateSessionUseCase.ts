import { ICompareHash } from "../../Domain/Interfaces/ICompareHash";
import { ITokenProvider } from "../../Domain/Interfaces/ITokenProvider";
import { IUserRepository } from "../../Domain/Repositories/UserRepository";
import { AppError } from "../../Utils/AppError";
import { CreateSessionDTO } from "./CreateSessionDTO";

export class CreateSessionUseCase{
    constructor(
        private userRepository: IUserRepository,
        private compareBcryptHash: ICompareHash,
        private createJwtToken: ITokenProvider
    ){}

    async execute({ email, password }: CreateSessionDTO){

        const userExist = await this.userRepository.findByEmail(email)

        if(!userExist){
            throw new AppError("User does not exist", 404)
        }

        const passwordExist = await this.compareBcryptHash.compare(password, userExist.passwordHash)

        if(!passwordExist){
            throw new AppError("Incorrect email/password", 401)
        }

        const token = this.createJwtToken.generateToken(
            { role: userExist.role },
            { subject: userExist.id }
        )

        return {
            token,
            
            user: {
                id: userExist.id,
                name: userExist.name,
                email: userExist.email,
                role: userExist.role
            }
        }

    }
}
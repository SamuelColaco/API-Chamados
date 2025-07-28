import { CreateSessionUseCase } from "../../../../UseCases/SessionUseCase/CreateSessionUseCase";
import { CompareBcryptHash } from "../../../Providers/Hash/CompareBcryptHash";
import { CreateToken } from "../../../Providers/Jwt/CreateToken";
import { PrismaUserRepository } from "../../../Repositories/PrismaUserRepository/PrismaUserRepository";
import { CreateSessionController } from "./CreateSessionController";

const userRepository = new PrismaUserRepository()
const compareBcryptHash = new CompareBcryptHash()
const createJwtToken = new CreateToken()

const createSessionUseCase = new CreateSessionUseCase(userRepository,compareBcryptHash,createJwtToken)

export const createSessionController = new CreateSessionController(createSessionUseCase)
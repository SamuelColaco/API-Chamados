import { CreateUserUseCase } from "../../../../UseCases/UserUseCase/UserDefaultUseCases/CreateUserUseCase/CreateUserUseCase";
import { DeleteUserUseCase } from "../../../../UseCases/UserUseCase/UserDefaultUseCases/DeleteUserUseCase/DeleteUserUseCase";
import { IndexUserUseCase } from "../../../../UseCases/UserUseCase/UserDefaultUseCases/IndexUserUseCase/IndexUserUseCase";
import { UpdateUserUseCase } from "../../../../UseCases/UserUseCase/UserDefaultUseCases/UpdateUserUseCase/UpdateUserUseCase";
import { DeleteSpecificUseCase } from "../../../../UseCases/UserUseCase/UserSpecificUseCase/DeleteSpecificUseCase/DeleteSpecificUseCase";
import { UpdateSpecificUseCase } from "../../../../UseCases/UserUseCase/UserSpecificUseCase/UpdateSpecificUseCase/UpdateSpecificUseCase";
import { CreateBcryptHash } from "../../../Providers/Hash/CreateBcryptHash";
import { PrismaUserRepository } from "../../../Repositories/PrismaUserRepository/PrismaUserRepository";
import { CreateUserController } from "./CreateUserController/CreateUserController";
import { DeleteUserController } from "./DeleteUserController/DeleteUserController";
import { IndexUserController } from "./IndexUserController/IndexUserController";
import { UpdateUserController } from "./UpdateUserController/UpdateUserController";
import { DeleteUserSpecificController } from "./UserSpecificController/DeleteUserSpecificController/DeleteUserSpecificController";
import { UpdateUserSpecificController } from "./UserSpecificController/UpdateUserSpecificController/UpdateUserSpecificController";


const userRepository = new PrismaUserRepository()
const createBcryptHash = new CreateBcryptHash()

const createUserUseCase = new CreateUserUseCase(userRepository, createBcryptHash)
const indexUserUseCase = new IndexUserUseCase(userRepository)
const updateUserUseCase = new UpdateUserUseCase(userRepository, createBcryptHash)
const updateSpecificUseCase = new UpdateSpecificUseCase(userRepository, createBcryptHash)
const deleteUserUseCase = new DeleteUserUseCase(userRepository)
const deleteSpecificUseCase = new DeleteSpecificUseCase(userRepository)

export const createUserController = new CreateUserController(createUserUseCase)
export const indexUserController = new IndexUserController(indexUserUseCase)
export const updateUserController = new UpdateUserController(updateUserUseCase)
export const updateUserSpecificController = new UpdateUserSpecificController(updateSpecificUseCase)
export const deleteUserController = new DeleteUserController(deleteUserUseCase)
export const deleteUserSpecificController = new DeleteUserSpecificController(deleteSpecificUseCase)
import { CreateServiceUseCase } from "../../../../UseCases/ServiceUseCase/CreateServiceUseCase/CreateServiceUseCase";
import { DeleteServiceUseCase } from "../../../../UseCases/ServiceUseCase/DeleteServiceUseCase/DeleteServiceUseCase";
import { IndexServiceUseCase } from "../../../../UseCases/ServiceUseCase/IndexServiceUseCase/IndexServiceUseCase";
import { UpdateServiceUseCase } from "../../../../UseCases/ServiceUseCase/UpdateServiceUseCase/UpdateServiceUseCase";
import { PrismaServiceRepository } from "../../../Repositories/PrismaServiceRepository/PrismaServiceRepository";
import { PrismaUserRepository } from "../../../Repositories/PrismaUserRepository/PrismaUserRepository";
import { CreateServiceController } from "./CreateServiceController/CreateServiceController";
import { DeleteServiceController } from "./DeleteServiceController/DeleteServiceController";
import { IndexServiceController } from "./IndexServiceController/IndexServiceController";
import { UpdateServiceController } from "./UpdateServiceController/UpdateServiceController";

const serviceRepository = new PrismaServiceRepository()
const userRepository = new PrismaUserRepository()

const createServiceUseCase = new CreateServiceUseCase(serviceRepository, userRepository)
const indexServiceUseCase = new IndexServiceUseCase(serviceRepository)
const updateServiceUseCase = new UpdateServiceUseCase(serviceRepository)
const deleteServiceUseCase = new DeleteServiceUseCase(serviceRepository)

export const createServiceController = new CreateServiceController(createServiceUseCase)
export const indexServiceController = new IndexServiceController(indexServiceUseCase)
export const updateServiceController = new UpdateServiceController(updateServiceUseCase)
export const deleteServiceController = new DeleteServiceController(deleteServiceUseCase)



import { UserRole } from "../../../Domain/Enums/UserRole"
import { CreateUserUseCase } from "../../../UseCases/UserUseCase/UserDefaultUseCases/CreateUserUseCase/CreateUserUseCase"

describe("CreateUserUseCase", () => {
    it("Create user with no troubles", async () => {

        const mockUserRepository = {
            findByEmail: jest.fn().mockResolvedValue(null),
            findById: jest.fn().mockResolvedValue(null),
            findAll: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const mockHashService = {
            hash: jest.fn().mockResolvedValue("passwordHash")
        }

        const createUserUseCase = new CreateUserUseCase(mockUserRepository, mockHashService)

        const userData = {
            name: "Samuel",
            email: "samuel@example.com",
            password: "123456",
            role: UserRole.CLIENT
        }

        await createUserUseCase.execute(userData)

        expect(mockUserRepository.save).toHaveBeenCalledWith(expect.objectContaining({
          name: "Samuel",
          email: "samuel@example.com",
          passwordHash: "passwordHash",
          role: "client"  
        }))
    })

    it("Create user with a email already in use", async () => {
         const mockUserRepository = {
            findByEmail: jest.fn().mockResolvedValue({
                name: "Samuel",
                email: "samuel@example.com",
                passwordHash: "passwordHash",
                role: "client"
            }),
            findById: jest.fn().mockResolvedValue(null),
            findAll: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const mockHashService = {
            hash: jest.fn().mockResolvedValue("passwordHash")
        }

        const createUserUseCase = new CreateUserUseCase(mockUserRepository, mockHashService)

        const userData = {
            name: "Bruno",
            email: "samuel@example.com",
            password: "123456",
            role: UserRole.CLIENT
        }

        await expect(createUserUseCase.execute(userData)).rejects.toMatchObject({
            message: "User already exist",
            statusCode: 401
        })
    })
})
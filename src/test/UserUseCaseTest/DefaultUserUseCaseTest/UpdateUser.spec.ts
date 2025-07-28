import { UserRole } from "../../../Domain/Enums/UserRole"
import { UpdateUserUseCase } from "../../../UseCases/UserUseCase/UserDefaultUseCases/UpdateUserUseCase/UpdateUserUseCase"


describe("UpdateUserUseCase", () => {
    it("Update user with no trouble", async () => {

        const mockUserRepository = {
            findByEmail: jest.fn().mockResolvedValue(null),
            findById: jest.fn().mockResolvedValue({
                id: "1",
                name: "Samuel",
                email: "samuel@example.com",
                passwordHash: "passwordHash",
                role: "client"
            }),
            findAll: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const mockHashedPassword = {
            hash: jest.fn().mockResolvedValue("passwordHash")
        }

        const updateUserUseCase = new UpdateUserUseCase(mockUserRepository, mockHashedPassword)

        const userData = {
            id: "1",
            email: "beb@gmail.com"
        }

        await updateUserUseCase.execute(userData)

        expect(mockUserRepository.update).toHaveBeenCalledWith(expect.objectContaining({
            id: "1",
            name: "Samuel",
            email: "beb@gmail.com",
            passwordHash: "passwordHash",
            role: "client"
        }))
    })

    it("Update user with id error", async () => {


        const mockUserRepository = {
            findByEmail: jest.fn().mockResolvedValue(null),
            findById: jest.fn().mockResolvedValue(null),
            findAll: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const mockHashedPassword = {
            hash: jest.fn().mockResolvedValue("passwordHash")
        }

        const updateUserUseCase = new UpdateUserUseCase(mockUserRepository, mockHashedPassword)

        const userData = {
            id: "1",
            email: "beb@gmail.com"
        }

        await expect(updateUserUseCase.execute(userData)).rejects.toMatchObject({
            message: "User don't exist",
            statusCode: 404
        })
    })
})
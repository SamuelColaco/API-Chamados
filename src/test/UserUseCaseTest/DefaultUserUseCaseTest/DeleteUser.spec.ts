import { DeleteUserUseCase } from "../../../UseCases/UserUseCase/UserDefaultUseCases/DeleteUserUseCase/DeleteUserUseCase"

describe("DeleteUserUseCase", () => {
    it("Delete user with no toruble", async () => {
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

        
        const deleteUserUseCase = new DeleteUserUseCase(mockUserRepository)

        const userData = {
            id: "1"
        }

        await deleteUserUseCase.execute(userData)

        expect(mockUserRepository.delete).toHaveBeenCalledWith(expect.objectContaining({
            id: "1",
            name: "Samuel",
            email: "samuel@example.com",
            passwordHash: "passwordHash",
            role: "client"
        }))
    })

    it("Delete user with id error", async () => {
        const mockUserRepository = {
            findByEmail: jest.fn().mockResolvedValue(null),
            findById: jest.fn().mockResolvedValue(null),
            findAll: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const deleteUserUseCase = new DeleteUserUseCase(mockUserRepository)

        const userData = {
            id: "1"
        }

        await expect(deleteUserUseCase.execute(userData)).rejects.toMatchObject({
            message: "User don't exist",
            statusCode: 404
        })
    })
} )
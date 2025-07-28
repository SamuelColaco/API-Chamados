import { CallStatus } from "../../Domain/Enums/CallStatus"
import { CreateCallUseCase } from "../../UseCases/CallUseCase/CreateCallUseCase/CreateCallUseCase"

describe("CreateCallUseCase", () => {
    it("Create call with no trouble", async () => {
        const mockCallRepository = {
            findById: jest.fn().mockResolvedValue(null),
            findByService: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const mockServiceRepository = {
            findById: jest.fn().mockResolvedValue({
                id: "1",
                employeeId: "1",
                name: "Descarte",
                price: 30
            }),
            findByName: jest.fn().mockResolvedValue(null),
            findByEmployeeId: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const mockUserRepository = {
            findByEmail: jest.fn().mockResolvedValue(null),
            findById: jest.fn().mockResolvedValue([{
                id: "1",
                name: "Bruno",
                email: "beu@gmail.com",
                passwordHash: "passwordHash",
                role: "employee"
            }, {
                id: "2",
                name: "Samuel",
                email: "samuel@example.com",
                passwordHash: "passwordHash",
                role: "client"
            }]),
            findAll: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const createCallUseCase = new CreateCallUseCase(mockCallRepository,mockUserRepository,mockServiceRepository)

        const callData = {
            employeeId: "1",
            clientId: "2",
            serviceId: "1",
            name: "Ajudar descrição",
            description: "Ajudar na descrição",
            status: CallStatus.PENDING
        }

        await createCallUseCase.execute(callData)

        expect(mockCallRepository.save).toHaveBeenCalledWith(expect.objectContaining({
            employeeId: "1",
            clientId: "2",
            serviceId: "1",
            name: "Ajudar descrição",
            description: "Ajudar na descrição",
            status: CallStatus.PENDING
        }))
    })

    it("Create call with client id error", async () => {

        const mockCallRepository = {
            findById: jest.fn().mockResolvedValue(null),
            findByService: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const mockServiceRepository = {
            findById: jest.fn().mockResolvedValue({
                id: "1",
                employeeId: "1",
                name: "Descarte",
                price: 30
            }),
            findByName: jest.fn().mockResolvedValue(null),
            findByEmployeeId: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const mockUserRepository = {
            findByEmail: jest.fn().mockResolvedValue(null),
            findById: jest.fn().mockResolvedValue(null),
            findAll: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const createCallUseCase = new CreateCallUseCase(mockCallRepository,mockUserRepository,mockServiceRepository)

        const callData = {
            employeeId: "1",
            clientId: "2",
            serviceId: "1",
            name: "Ajudar descrição",
            description: "Ajudar na descrição",
            status: CallStatus.PENDING
        }

        await expect(createCallUseCase.execute(callData)).rejects.toMatchObject({
            message: "User don't exist",
            statusCode: 404
        })
    })

    it("Create call with employee id error", async () => {

        const mockCallRepository = {
            findById: jest.fn().mockResolvedValue(null),
            findByService: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const mockServiceRepository = {
            findById: jest.fn().mockResolvedValue({
                id: "1",
                employeeId: "1",
                name: "Descarte",
                price: 30
            }),
            findByName: jest.fn().mockResolvedValue(null),
            findByEmployeeId: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const mockUserRepository = {
            findByEmail: jest.fn().mockResolvedValue(null),
            findById: jest.fn().mockImplementation(async (id: string) => {
                if(id == "2")return Promise.resolve({
                    id: "2",
                    name: "Samuel",
                    email: "samuel@example.com",
                    passwordHash: "passwordHash",
                    role: "client"

                })
            }),
            findAll: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const createCallUseCase = new CreateCallUseCase(mockCallRepository,mockUserRepository,mockServiceRepository)

        const callData = {
            employeeId: "1",
            clientId: "2",
            serviceId: "1",
            name: "Ajudar descrição",
            description: "Ajudar na descrição",
            status: CallStatus.PENDING
        }

        await expect(createCallUseCase.execute(callData)).rejects.toMatchObject({
            message: "Employee don't exist",
            statusCode: 404
        })

    })

    it("Create call with service id error", async () => {
        const mockCallRepository = {
            findById: jest.fn().mockResolvedValue(null),
            findByService: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const mockServiceRepository = {
            findById: jest.fn().mockResolvedValue(null),
            findByName: jest.fn().mockResolvedValue(null),
            findByEmployeeId: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const mockUserRepository = {
            findByEmail: jest.fn().mockResolvedValue(null),
            findById: jest.fn().mockResolvedValue([{
                id: "1",
                name: "Bruno",
                email: "beu@gmail.com",
                passwordHash: "passwordHash",
                role: "employee"
            }, {
                id: "2",
                name: "Samuel",
                email: "samuel@example.com",
                passwordHash: "passwordHash",
                role: "client"
            }]),
            findAll: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const createCallUseCase = new CreateCallUseCase(mockCallRepository,mockUserRepository,mockServiceRepository)

        const callData = {
            employeeId: "1",
            clientId: "2",
            serviceId: "1",
            name: "Ajudar descrição",
            description: "Ajudar na descrição",
            status: CallStatus.PENDING
        }

        await expect(createCallUseCase.execute(callData)).rejects.toMatchObject({
            message: "Service don't exist",
            statusCode: 404
        })

    })
})
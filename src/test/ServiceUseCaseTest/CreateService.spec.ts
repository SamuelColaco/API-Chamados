import { CreateServiceUseCase } from "../../UseCases/ServiceUseCase/CreateServiceUseCase/CreateServiceUseCase"

describe("CreateServiceUseCase", () => {
    it("Create service with no troubles", async () => {
        const mockUserRepository = {
            findByEmail: jest.fn().mockResolvedValue(null),
            findById: jest.fn().mockResolvedValue({
                id: "1",
                name: "Bruno",
                email: "beu@gmail.com",
                passwordHash: "passwordHash",
                role: "employee"
            }),
            findAll: jest.fn().mockResolvedValue(null),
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

        const createServiceUseCase = new CreateServiceUseCase( mockServiceRepository, mockUserRepository )

        const serviceData = {
            employeeId: "1",
            name: "Organização",
            price: 30
        }

        await createServiceUseCase.execute(serviceData)

        expect(mockServiceRepository.save).toHaveBeenCalledWith(expect.objectContaining({
            employeeId: "1",
            name: "Organização",
            price: 30
        }))

    })

    it("Create a service with name existent", async () => {
        const mockUserRepository = {
            findByEmail: jest.fn().mockResolvedValue(null),
            findById: jest.fn().mockResolvedValue({
                id: "1",
                name: "Bruno",
                email: "beu@gmail.com",
                passwordHash: "passwordHash",
                role: "employee"
            }),
            findAll: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        
        const mockServiceRepository = {
            findById: jest.fn().mockResolvedValue(null),
            findByName: jest.fn().mockResolvedValue({
                id: "1",
                employeeId: "1",
                name: "Organização",
                price: 30
            }),
            findByEmployeeId: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const createServiceUseCase = new CreateServiceUseCase( mockServiceRepository, mockUserRepository )

        const serviceData = {
            employeeId: "1",
            name: "Organização",
            price: 30
        }

        await expect(createServiceUseCase.execute(serviceData)).rejects.toMatchObject({
            message: "Service already exist",
            statusCode: 401
        })
    })

      it("Create a service with employee id error", async () => {
        const mockUserRepository = {
            findByEmail: jest.fn().mockResolvedValue(null),
            findById: jest.fn().mockResolvedValue(null),
            findAll: jest.fn().mockResolvedValue(null),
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

        const createServiceUseCase = new CreateServiceUseCase( mockServiceRepository, mockUserRepository )

        const serviceData = {
            employeeId: "1",
            name: "Organização",
            price: 30
        }

        await expect(createServiceUseCase.execute(serviceData)).rejects.toMatchObject({
            message: "User don't exist",
            statusCode: 404
        })

    })

     it("Create a service with employee role error", async () => {
        const mockUserRepository = {
            findByEmail: jest.fn().mockResolvedValue(null),
            findById: jest.fn().mockResolvedValue({
                id: "1",
                name: "Bruno",
                email: "beu@gmail.com",
                passwordHash: "passwordHash",
                role: "client"
                }),
            findAll: jest.fn().mockResolvedValue(null),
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

        const createServiceUseCase = new CreateServiceUseCase( mockServiceRepository, mockUserRepository )

        const serviceData = {
            employeeId: "1",
            name: "Organização",
            price: 30
        }

        await expect(createServiceUseCase.execute(serviceData)).rejects.toMatchObject({
            message: "User is not an employee",
            statusCode: 403
        })

    })

})
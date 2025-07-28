import { UpdateServiceUseCase } from "../../UseCases/ServiceUseCase/UpdateServiceUseCase/UpdateServiceUseCase"

describe("UpdateServiceUseCase", () => {
    it("Update service with no troubles", async () => {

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

        
        const updateServiceUseCase = new UpdateServiceUseCase(mockServiceRepository)

        const serviceData = {
            id: "1",

            name: "Descrição de dados"
        }

        await updateServiceUseCase.execute(serviceData)

        expect(mockServiceRepository.update).toHaveBeenCalledWith(expect.objectContaining({
            id: "1",
            employeeId: "1",
            name: "Descrição de dados",
            price: 30
        }))

    })

    it("Update service with id error", async () => {
        
        const mockServiceRepository = {
            findById: jest.fn().mockResolvedValue(null),
            findByName: jest.fn().mockResolvedValue(null),
            findByEmployeeId: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const updateServiceUseCase = new UpdateServiceUseCase(mockServiceRepository)

        const serviceData = {
            id: "1",
            name: "Descrição dos dados"
        }

        await expect(updateServiceUseCase.execute(serviceData)).rejects.toMatchObject({
            message: "Service don't exist",
            statusCode: 404
        })
    })
})
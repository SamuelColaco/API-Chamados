import { DeleteServiceUseCase } from "../../UseCases/ServiceUseCase/DeleteServiceUseCase/DeleteServiceUseCase"

describe("DeleteServiceUseCase", () => {
    it("Delete service with no troubles", async () => {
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



        const deleteServiceUseCase = new DeleteServiceUseCase(mockServiceRepository)

        const serviceData = {
            id: "1"
        }


        await deleteServiceUseCase.execute(serviceData)

        expect(mockServiceRepository.delete).toHaveBeenCalledWith("1")
    })

    it("Delete service with id error", async () => {

        const mockServiceRepository = {
            findById: jest.fn().mockResolvedValue(null),
            findByName: jest.fn().mockResolvedValue(null),
            findByEmployeeId: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const deleteServiceUseCase = new DeleteServiceUseCase(mockServiceRepository)

        const serviceData = {
            id: "1"
        }

        await expect(deleteServiceUseCase.execute(serviceData)).rejects.toMatchObject({
            message: "Service don't exist",
            statusCode: 404
        })
    })
})
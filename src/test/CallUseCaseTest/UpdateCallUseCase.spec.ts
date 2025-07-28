import { UpdateCallUseCase } from "../../UseCases/CallUseCase/UpdateCallUseCase/UpdateCallUseCase"


describe("UpdateCallUseCase", () => {
    it("Update call with no troubles", async () => {
        const mockCallRepository = {
            findById: jest.fn().mockResolvedValue({
                id: "1",
                employeeId: "1",
                clientId: "2",
                serviceId: "5",
                name: "Ajudar na base de dados",
                description:"Ajudar nas tarefas do banco de dados",
                status: "pending"
            }),
            findByService: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const updateCallUseCase = new UpdateCallUseCase(mockCallRepository)

        const callData = {
            id: "1",

            name: "Ajuda com dados"
        }

        await updateCallUseCase.execute(callData)

        expect(mockCallRepository.update).toHaveBeenCalledWith({
            id: "1",
            employeeId: "1",
            clientId: "2",
            serviceId: "5",
            name: "Ajuda com dados",
            description: "Ajudar nas tarefas do banco de dados",
            status: "pending"
        })

    })

    it("Update call with id error", async () => {
        const mockCallRepository = {
            findById: jest.fn().mockResolvedValue(null),
            findByService: jest.fn().mockResolvedValue(null),
            delete: jest.fn(),
            update: jest.fn(),
            save: jest.fn()
        }

        const updateCallUseCase = new UpdateCallUseCase(mockCallRepository)

        const callData = {
            id: "1",

            name: "Ajuda com dados"
        }

        await expect(updateCallUseCase.execute(callData)).rejects.toMatchObject({
            message: "Call don't exist",
            statusCode: 404
        })

    })
})
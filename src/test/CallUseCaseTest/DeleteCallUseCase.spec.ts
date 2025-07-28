import { DeleteCallUseCase } from "../../UseCases/CallUseCase/DeleteCallUseCase/DeleteCallUseCase"

describe("DeleteCallUseCase", () => {
        it("Delete call with no trouble", async () => {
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
    
            const deleteCallUseCase = new DeleteCallUseCase(mockCallRepository)
    
            const callData = {
                id: "1",
            }
    
            await deleteCallUseCase.execute(callData)

            expect(mockCallRepository.delete).toHaveBeenCalledWith(expect.objectContaining({
                    id: "1",
                    employeeId: "1",
                    clientId: "2",
                    serviceId: "5",
                    name: "Ajudar na base de dados",
                    description:"Ajudar nas tarefas do banco de dados",
                    status: "pending"
            }))
        })

        it("Delete call with id error", async () => {
                const mockCallRepository = {
                findById: jest.fn().mockResolvedValue(null),
                findByService: jest.fn().mockResolvedValue(null),
                delete: jest.fn(),
                update: jest.fn(),
                save: jest.fn()
            }
    
            const deleteCallUseCase = new DeleteCallUseCase(mockCallRepository)
    
            const callData = {
                id: "1",
            }
    
            await expect(deleteCallUseCase.execute(callData)).rejects.toMatchObject({
                message: "Call don't exist",
                statusCode: 404
            })

        })
})
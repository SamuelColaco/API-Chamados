import { CallStatus } from "../../Domain/Enums/CallStatus";

export class CallResponseDTO {
    constructor(
        public id: string,
        public employeeId: string,
        public employeeName: string,
        public clientId: string,
        public clientName: string,
        public serviceId: string,
        public serviceName: string,
        public servicePrice: number,
        public name: string,
        public description: string,
        public status: CallStatus
    ) {}
}
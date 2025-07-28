import { UserRole } from "../../../../Domain/Enums/UserRole"

export interface CreateUserDTO{
    name: string
    email: string
    password: string
    role: UserRole
}
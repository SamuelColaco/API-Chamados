import { User } from "../Entities/User";

export interface IUserRepository{
    findById(id: string): Promise<User | null>
    findByEmail(email: string): Promise<User | null>
    findAll(): Promise<User[]>
    delete(user: User): Promise<void>
    update(user: User): Promise<void>
    save(user: User): Promise<void>    
}
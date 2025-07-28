
export interface IHashGenerator{
    hash(password: string): Promise<string>
}
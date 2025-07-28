import { compare } from 'bcrypt';
import { ICompareHash } from '../../../Domain/Interfaces/ICompareHash';

export class CompareBcryptHash implements ICompareHash {
    async compare(password: string, passwordHash: string): Promise<boolean> {
        return  await compare(password, passwordHash)
    }
}   
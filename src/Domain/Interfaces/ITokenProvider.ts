
export interface ITokenProvider {
    generateToken(payload: Record<string, unknown>, options?: {subject: string}): string
}
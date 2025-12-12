import { hashSync } from "bcrypt-ts"

export const HashPassword = async(password: string) => {
    return hashSync(password, 10)
}
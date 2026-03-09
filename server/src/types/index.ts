import { Document } from "mongoose"

export type TUser = Document & {
    name: string,
    email: string,
    password: string,
    handle: string,
    description: string,
    image: string,
    imagePublicId: string,
    links: string
}
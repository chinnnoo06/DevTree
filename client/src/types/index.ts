import type z from "zod";
import type { SocialNetworkSchema, UserHandleSchema, UserSchema, UserSessionSchema } from "../schemas";

export type TUser = z.infer<typeof UserSchema>

export type TUserSession = z.infer<typeof UserSessionSchema>

export type TUserHandle = z.infer<typeof UserHandleSchema>

export type TRegisterForm = Pick<TUser, 'name' | 'handle' | 'email'> & {
    password: string,
    password_confirmation: string
}

export type TLoginForm = Pick<TUser, 'email' | 'password'>

export type TUpdateUserForm = Pick<TUser,  'handle' | 'description'>

export type TSocialNetwork = z.infer<typeof SocialNetworkSchema>

export type TDevTreeLink = Pick<TSocialNetwork, 'name' | 'url' | 'enabled'>
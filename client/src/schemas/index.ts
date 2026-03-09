import z from "zod";

export const UserSchema = z.object({
    _id: z.string(),
    name: z.string(),
    email: z.string(),
    password: z.string(),
    handle: z.string(),
    description: z.string(),
    image: z.string(),
    links: z.string()
})

export const UserSessionSchema = UserSchema.omit({
    password: true
})

export const UserHandleSchema = UserSchema.pick({
    name: true,
    handle: true,
    description: true,
    image: true,
    links: true
})

export const SocialNetworkSchema = z.object({
    _id: z.number(),
    name: z.string(),
    url: z.string(),
    enabled: z.boolean()
})
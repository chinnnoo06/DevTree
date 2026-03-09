import { isAxiosError } from "axios"
import api from "../lib/axios"
import type { TLoginForm, TRegisterForm, TUser, TUserHandle } from "../types"
import { UserHandleSchema, UserSessionSchema } from "../schemas"

export const createAccount = async (formData: TRegisterForm) => {
    try {
        const { data: { message } }: { data: { message: string } } = await api.post('/auth/register', formData)
        return message
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export const login = async (formData: TLoginForm) => {
    try {
        const { data } = await api.post('/auth/login', formData)

        localStorage.setItem('AUTH_DEVTREE', data.token)
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export const getUser = async () => {
    try {
        const { data } = await api.get('/user')

        const response = UserSessionSchema.safeParse(data.user)

        if (!response.success) {
            throw new Error("Datos de usuario inválidos")
        }

        return response.data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export const updateProfile = async (formData: TUser) => {
    try {
        const { data: { message } }: { data: { message: string } } = await api.patch('/user', formData)
        return message
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export const uploadImage = async (file: File) => {
    let formData = new FormData()
    formData.append('file', file)

    try {
        const { data: { image } }: { data: { image: string } } = await api.post('/user/image', formData)
        return image
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export const getUserByHanlde = async (handle: TUserHandle['handle']) => {
    try {
        const { data } = await api.get(`/${handle}`)

        const response = UserHandleSchema.safeParse(data.user)

        if (!response.success) {
            throw new Error("Datos de usuario inválidos")
        }

        return response.data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

export const searchUserByHanlde = async (handle: TUserHandle['handle']) => {
    try {
        const { data: { message } }: { data: { message: string } } = await api.post(`/search`, { handle })

        return message
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}
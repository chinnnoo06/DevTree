import { Request, Response } from 'express'
import colors from 'colors'
import { User } from '../models/User'
import { checkPassword, hashPassword } from '../utils/auth'
import slug from 'slug'
import { generateJWT } from '../utils/jwt'
import formidable from 'formidable'
import { v4 as uuid } from 'uuid'
import cloudinary from '../config/cloudinary'

export const createAcount = async (req: Request, res: Response) => {
    const data = req.body

    try {
        const userExist = await User.findOne({ email: data.email })

        if (userExist) {
            const error = new Error('El usuario ya esta registrado')
            return res.status(401).json({ error: error.message })
        }

        const handle = slug(data.handle, '')

        const handleExist = await User.findOne({ handle })

        if (handleExist) {
            const error = new Error('El nombre de usuario ya esta en uso')
            return res.status(401).json({ error: error.message })
        }

        const user = new User(data)

        user.password = await hashPassword(data.password)
        user.handle = handle

        await user.save()

        return res.status(200).json({ message: "Cuenta creada con éxito" });
    } catch (error) {
        console.log(colors.red.bold("Error al registrar usuario"), error);
        return res.status(500).json({
            error: error instanceof Error ? error.message : "Error desconocido"
        });
    }
}

export const login = async (req: Request, res: Response) => {
    const data = req.body

    try {
        const user = await User.findOne({ email: data.email })

        if (!user) {
            const error = new Error('El usuario no esta registrado')
            return res.status(404).json({ error: error.message })
        }

        const isPasswordCorrect = await checkPassword(data.password, user.password)

        if (!isPasswordCorrect) {
            const error = new Error('Contraseña incorrecta')
            return res.status(401).json({ error: error.message })
        }

        const token = generateJWT({ id: user._id })

        return res.status(200).json({ token });
    } catch (error) {
        console.log(colors.red.bold("Error al registrar usuario"), error);
        return res.status(500).json({
            error: error instanceof Error ? error.message : "Error desconocido"
        });
    }
}

export const getUser = async (req: Request, res: Response) => {
    return res.status(200).json({ user: req.user });
}

export const updateProfile = async (req: Request, res: Response) => {
    const data = req.body

    try {
        const handle = slug(data.handle, '')

        const handleExist = await User.findOne({ handle })

        if (handleExist && handleExist.email !== req.user.email) {
            const error = new Error('El nombre de usuario ya esta en uso')
            return res.status(401).json({ error: error.message })
        }

        req.user.handle = data.handle
        req.user.description = data.description
        req.user.links = data.links

        await req.user.save()

        return res.status(200).json({ message: "Perfil actualizado correctamente" });
    } catch (error) {
        console.log(colors.red.bold("Error al actualizar usuario"), error);
        return res.status(500).json({
            error: error instanceof Error ? error.message : "Error desconocido"
        });
    }
}

export const uploadImage = async (req: Request, res: Response) => {
    const form = formidable({ multiples: false })

    try {
        form.parse(req, (error, fields, files) => {
            if (req.user.imagePublicId) {
                cloudinary.uploader.destroy(req.user.imagePublicId, async function (error, result) {
                    if (error) {
                        const error = new Error('Hubo un error al eliminar la imagen anterior')
                        return res.status(500).json({ error: error.message })
                    }
                    if (result) {
                        console.log("Imagen anterior eliminada correctamente en cloudinary")
                    }
                })
            }

            cloudinary.uploader.upload(files.file[0].filepath, { public_id: uuid() }, async function (error, result) {
                if (error) {
                    const error = new Error('Hubo un error al subir la imagen')
                    return res.status(500).json({ error: error.message })
                }
                if (result) {
                    req.user.image = result.secure_url
                    req.user.imagePublicId = result.public_id

                    await req.user.save()
                    res.json({ image: result.secure_url })
                }
            })
        })
    } catch (error) {
        console.log(colors.red.bold("Hubo un error al subir la imagen"), error);
        return res.status(500).json({
            error: error instanceof Error ? error.message : "Error desconocido"
        });
    }
}

export const getUserByHandle = async (req: Request, res: Response) => {
    const { handle } = req.params

    try {
        const user = await User.findOne({ handle }).select('-__v -_id -password -email -imagePublicId -createdAt -updatedAt')

        if (!user) {
            const error = new Error('El usuario no esta registrado')
            return res.status(404).json({ error: error.message })
        }

        return res.status(200).json({ user });
    } catch (error) {
        console.log(colors.red.bold("Hubo un error al obtener usuario por el handle"), error);
        return res.status(500).json({
            error: error instanceof Error ? error.message : "Error desconocido"
        });
    }
}

export const searchUserByHandle = async (req: Request, res: Response) => {
    const { handle } = req.body

    try {
        const userExist = await User.findOne({ handle }).select('-__v -_id -password -email -imagePublicId -createdAt -updatedAt')

        if (userExist) {
            const error = new Error(`${handle} no está disponible`)
            return res.status(404).json({ error: error.message })
        }

        return res.status(200).json({ message: `${handle} está disponible` });
    } catch (error) {
        console.log(colors.red.bold("Hubo un error al obtener usuario por el handle"), error);
        return res.status(500).json({
            error: error instanceof Error ? error.message : "Error desconocido"
        });
    }
}
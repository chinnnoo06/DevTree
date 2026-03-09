import { Schema, model } from "mongoose"
import { TUser } from "../types"

const UserSchema = new Schema<TUser>(
    {
        name: {
            type: String,
            require: true,
            trim: true
        },
        handle: {
            type: String,
            require: true,
            trim: true,
            lowercase: true,
            unique: true,
        },
        email: {
            type: String,
            require: true,
            trim: true,
            unique: true,
            lowercase: true
        },
        password: {
            type: String,
            require: true,
            trim: true
        },
        description: {
            type: String,
            default: ''
        },
        image: {
            type: String,
            default: ''
        },
        imagePublicId: {
            type: String,
            default: ''
        },
        links: {
            type: String,
            default: '[]'
        },
    },
    {
        timestamps: true,
    }
)

export const User = model<TUser>("User", UserSchema, "users");

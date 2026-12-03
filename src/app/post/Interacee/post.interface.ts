import { Types } from "mongoose"

export interface IPost {
    content: string
    author: Types.ObjectId
    createdAt?: Date
    updatedAt?: Date
}
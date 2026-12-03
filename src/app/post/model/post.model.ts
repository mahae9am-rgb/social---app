import { HydratedDocument, model, Schema, Types } from "mongoose"

export interface IPost {
    content: string
    title: string
    userId: Types.ObjectId
    allowComments: boolean
    reactionsCount: number
}

export type postDocument = HydratedDocument<IPost>

const schema = new Schema<IPost>({
    content: { type: String, required: true, trim: true, minLength: 6, maxLength: 900 },
    title: { type: String, required: true, trim: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    allowComments: { type: Boolean, default: true },
    reactionsCount: { type: Number, default: 0 }
}, { timestamps: true })

export const postModel = model<IPost>("Post", schema)
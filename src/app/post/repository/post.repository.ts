import { IPost } from "../model/post.model";
import { postDocument, postModel } from "../model/post.model";
import { abstractRepository } from "../../../lib/db/acbstract.repository";
import { injectable } from "tsyringe";
@injectable()
export class PostRepository extends abstractRepository<IPost> {
    constructor() {
        super(postModel)
    }

    async findById(id: string): Promise<postDocument | null> {
        return postModel.findById(id)
    }

    async findByAuthor(authorId: string): Promise<postDocument[]> {
        return postModel.find({ userId: authorId }).sort({ createdAt: -1 })
    }
}

export default new PostRepository()
import { isValidObjectId } from "mongoose";
import { AppError } from "../../../lib/error/error";
import postRepository, { PostRepository } from "../repository/post.repository";
import { CreatePostDto, UpdatePostDto } from "../dto";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/token";

@injectable()
export class PostService {
constructor(@inject(TOKENS.PostRepository) private readonly PostRepository:PostRepository){}
    private findPostOrFail = async (postId: string) => {
        if (!isValidObjectId(postId)) throw new AppError('invalid post id', 400)
        const post = await this.PostRepository.findById(postId)
        if (!post) throw new AppError('post not found', 404)
        return post
    }

    private assertOwner = (ownerId: string, myId: string) => {
        if (ownerId !== myId) throw new AppError('you are not the owner of this post', 403)
    }

    create = async (myId: string, dto: CreatePostDto) => {
        const { title, content, allowComments } = dto
        if (!title?.trim()) throw new AppError('title is required', 400)
        if (!content || content.trim().length < 6) throw new AppError('content must be at least 6 characters', 400)

        return this.PostRepository.create({ title, content, allowComments, userId: myId as any })
    }

    getMyPosts = async (myId: string) => {
        return this.PostRepository.findByAuthor(myId)
    }

    getOne = async (postId: string) => {
        return this.findPostOrFail(postId)
    }

    update = async (myId: string, postId: string, dto: UpdatePostDto) => {
        const { title, content, allowComments } = dto
        if (content !== undefined && content.trim().length < 6) {
            throw new AppError('content must be at least 6 characters', 400)
        }

        const post = await this.findPostOrFail(postId)
        this.assertOwner(post.userId.toString(), myId)

        return this.PostRepository.update(
            { _id: postId },
            { title, content, allowComments },
            { new: true }
        )
    }

    delete = async (myId: string, postId: string) => {
        const post = await this.findPostOrFail(postId)
        this.assertOwner(post.userId.toString(), myId)

        await this.PostRepository.delete({ _id: postId })
    }
}


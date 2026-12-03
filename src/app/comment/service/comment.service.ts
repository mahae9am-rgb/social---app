import { inject, injectable } from "tsyringe";
import { isValidObjectId } from "mongoose";
import { AppError } from "../../../lib/error/error";
import { TOKENS } from "../../../lib/di/token";
import { CommentRepository } from "../repository/comment.repository";
import { PostRepository } from "../../post/repository/post.repository";
import { CreateCommentDto, UpdateCommentDto } from "../dto";

@injectable()
export class CommentService {
    constructor(
        @inject(TOKENS.CommentRepository) private readonly commentRepository: CommentRepository,
        @inject(TOKENS.PostRepository) private readonly postRepository: PostRepository
    ) {}

    private findPostOrFail = async (postId: string) => {
        if (!isValidObjectId(postId)) throw new AppError('invalid post id', 400)
        const post = await this.postRepository.findById(postId)
        if (!post) throw new AppError('post not found', 404)
        return post
    }

    private findCommentOrFail = async (commentId: string) => {
        if (!isValidObjectId(commentId)) throw new AppError('invalid comment id', 400)
        const comment = await this.commentRepository.findById(commentId)
        if (!comment) throw new AppError('comment not found', 404)
        return comment
    }

    create = async (myId: string, postId: string, dto: CreateCommentDto) => {
        if (!dto?.content?.trim()) throw new AppError('content is required', 400)

        const post = await this.findPostOrFail(postId)
        if (!post.allowComments) throw new AppError('comments are disabled on this post', 403)

        return this.commentRepository.create({
            content: dto.content,
            postId: postId as any,
            userId: myId as any
        })
    }

    getByPost = async (postId: string) => {
        await this.findPostOrFail(postId)
        return this.commentRepository.findByPost(postId)
    }

    getOne = async (commentId: string) => {
        return this.findCommentOrFail(commentId)
    }

    update = async (myId: string, commentId: string, dto: UpdateCommentDto) => {
        if (!dto?.content?.trim()) throw new AppError('content is required', 400)

        const comment = await this.findCommentOrFail(commentId)
        if (comment.userId.toString() !== myId) {
            throw new AppError('you are not the owner of this comment', 403)
        }

        return this.commentRepository.update(
            { _id: commentId },
            { content: dto.content },
            { new: true }
        )
    }

    delete = async (myId: string, commentId: string) => {
        const comment = await this.findCommentOrFail(commentId)

        const isCommentOwner = comment.userId.toString() === myId

        const post = await this.postRepository.findById(comment.postId.toString())
        const isPostOwner = post ? post.userId.toString() === myId : false

        if (!isCommentOwner && !isPostOwner) {
            throw new AppError('you are not allowed to delete this comment', 403)
        }

        await this.commentRepository.delete({ _id: commentId })
    }
}
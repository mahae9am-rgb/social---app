import { inject, injectable } from "tsyringe";
import { Request, Response } from "express";
import { TOKENS } from "../../../lib/di/token";
import { CommentService } from "../service/comment.service";

@injectable()
export class CommentController {
    constructor(
        @inject(TOKENS.CommentService) private readonly commentService: CommentService
    ) {}

    create = async (req: Request, res: Response) => {
        const data = await this.commentService.create(req.user!.sub, req.params.postId as string, req.body)
        res.status(201).json({ message: 'comment created successfully', data })
    }

    getByPost = async (req: Request, res: Response) => {
        const data = await this.commentService.getByPost(req.params.postId as string)
        res.status(200).json({ message: 'comments fetched', data })
    }

    getOne = async (req: Request, res: Response) => {
        const data = await this.commentService.getOne(req.params.id as string)
        res.status(200).json({ message: 'comment fetched', data })
    }

    update = async (req: Request, res: Response) => {
        const data = await this.commentService.update(req.user!.sub, req.params.id as string, req.body)
        res.status(200).json({ message: 'comment updated', data })
    }

    delete = async (req: Request, res: Response) => {
        await this.commentService.delete(req.user!.sub, req.params.id as string)
        res.status(200).json({ message: 'comment deleted successfully' })
    }
}
import { Request, Response } from "express";
import  { PostService } from "../service/post.service";
import { inject,injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/token";



@injectable()
export class PostController {
constructor(@inject(TOKENS.PostService) private readonly PostService:PostService){}
    create = async (req: Request, res: Response) => {
        const data = await this.PostService.create(req.user!.sub, req.body)
        res.status(201).json({ message: 'post created successfully', data })
    }

    getMyPosts = async (req: Request, res: Response) => {
        const data = await this.PostService.getMyPosts(req.user!.sub)
        res.status(200).json({ message: 'posts fetched', data })
    }

    getOne = async (req: Request, res: Response) => {
        const data = await this.PostService.getOne(req.params.id as string)
        res.status(200).json({ message: 'post fetched', data })
    }

    update = async (req: Request, res: Response) => {
        const data = await this.PostService.update(req.user!.sub, req.params.id as string, req.body)
        res.status(200).json({ message: 'post updated', data })
    }

    delete = async (req: Request, res: Response) => {
        await this.PostService.delete(req.user!.sub, req.params.id as string)
        res.status(200).json({ message: 'post deleted successfully' })
    }
}


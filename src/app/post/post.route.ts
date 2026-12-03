import { Router } from "express";
import { PostController } from "./controller/post.controller";
import { authGuard } from "../../lib/guard/auth.guard";
import { container } from "tsyringe";
import { TOKENS } from "../../lib/di/token";


export const postController=container.resolve<PostController>(TOKENS.PostController) 
export const router = Router()

router.post('/', authGuard, postController.create)
router.get('/', authGuard, postController.getMyPosts)
router.get('/:id', authGuard, postController.getOne)
router.patch('/:id', authGuard, postController.update)
router.delete('/:id', authGuard, postController.delete)
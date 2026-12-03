import { Router } from "express";
import { container } from "tsyringe";
import { TOKENS } from "../../lib/di/token";
import { CommentController } from "./contoller/comment.controller";
import { authGuard } from "../../lib/guard/auth.guard";

const commentController = container.resolve<CommentController>(TOKENS.CommentController)

export const router = Router()

router.post('/post/:postId', authGuard, commentController.create)
router.get('/post/:postId', authGuard, commentController.getByPost)
router.get('/:id', authGuard, commentController.getOne)
router.patch('/:id', authGuard, commentController.update)
router.delete('/:id', authGuard, commentController.delete)
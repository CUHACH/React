import { Router } from "express";
import offerRouter from './offerRoutes.js'
import userRotes from './userRoutes.js'
import reviewRouter from './reviewRoutes.js'

const router = new Router()

router.use('/', offerRouter)
router.use('/', userRotes)
router.use('/comments', reviewRouter)

export default router
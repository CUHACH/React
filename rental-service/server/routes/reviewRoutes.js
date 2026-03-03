import Router from 'express'
import { addReview } from '../controllers/reviewController.js'
import { getReviewsByOfferId } from '../controllers/reviewController.js'
import { authenticateToken } from '../middleware/authMiddleware.js';
const router = new Router()

// POST should also require a valid user token so req.user is defined
router.post('/:offerId', authenticateToken, addReview)
router.get('/:offerId', getReviewsByOfferId);
export default router
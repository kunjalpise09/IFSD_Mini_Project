import { Router } from 'express';
import { getProducts, getProductById, createProduct, deleteProduct, compare } from '../controllers/productController.js';
import { authRequired } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', authRequired, createProduct);
router.delete('/:id', authRequired, deleteProduct);
router.post('/compare', compare);

export default router;



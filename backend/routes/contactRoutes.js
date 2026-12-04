import { Router } from 'express';
import { getContacts, submitContact } from '../controllers/contactController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';

const router = Router();

// Public: Submit a contact form message (validated & saved to MongoDB)
router.post('/', submitContact);

// Protected: Retrieve saved contact messages (Admin only)
router.get('/', requireAdmin, getContacts);

export default router;

import { Router } from 'express';
import anagramCheckController from '../controllers/anagramCheck.controller.js';

const router = Router();

router.post('/', anagramCheckController.checkAnagram);

export default router;

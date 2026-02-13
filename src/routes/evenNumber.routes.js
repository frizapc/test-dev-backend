import { Router } from 'express';
import evenNumberController from '../controllers/evenNumber.controller.js';

const router = Router();

router.get('/', evenNumberController.getAll);

export default router;

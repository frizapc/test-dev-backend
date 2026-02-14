import { Router } from 'express';
import caseController from '../controllers/case.controller.js';

const router = Router();

router.get('/', caseController.getAll);

export default router;

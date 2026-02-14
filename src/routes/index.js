import { Router } from "express";
import petRouter from "./pet.routes.js";
import evenNumberRouter from "./evenNumber.routes.js";
import anagramCheckRouter from "./anagramCheck.routes.js";
import caseRouter from "./case.routes.js";

const router = Router();

router.use('/pets', petRouter);
router.use('/even-numbers', evenNumberRouter);
router.use('/anagram-check', anagramCheckRouter);
router.use('/case', caseRouter);

export default router;
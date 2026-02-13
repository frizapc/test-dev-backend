import { Router } from "express";
import petRouter from "./pet.routes.js";
import evenNumberRouter from "./evenNumber.routes.js";
import anagramCheckRouter from "./anagramCheck.routes.js";

const router = Router();

router.use('/pets', petRouter);
router.use('/even-numbers', evenNumberRouter);
router.use('/anagram-check', anagramCheckRouter);

export default router;
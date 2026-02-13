import { Router } from "express";
import petRouter from "./pet.routes.js";

const router = Router();

router.use('/pets', petRouter);

export default router;
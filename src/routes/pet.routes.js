import { Router } from 'express';
import petController from '../controllers/pet.controller.js';

const router = Router();

router.post("/", petController.create);
router.get("/", petController.getAll);
router.get('/favorites', petController.getFavorites);
router.patch(
  '/update/persia-mainecoon',
  petController.updatePersiaToMaineCoon,
);
router.get('/count/type', petController.countByType);
router.get('/palindromes', petController.getPalindromePetNames);


export default router;
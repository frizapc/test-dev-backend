import petService from '../services/pet.service.js';

const petController = {
  getAll(req, res, next) {
    try {
      const result = petService.getAll();

      res.status(200).json({
        success: true,
        message: 'Berhasil mengambil data hewan',
        data: result,
      });
    } catch (err) {
      next(err);
    }
  },

  create(req, res, next) {
    try {
      const data = req.body;

      const result = petService.create(data);

      return res.status(201).json({
        success: true,
        message: 'Hewan berhasil ditambahkan',
        data: result,
      });
    } catch (err) {
      next(err);
    }
  },

  getFavorites(req, res, next) {
    try {
      const { sort } = req.query;

      const result = petService.getFavorites(sort);

      res.status(200).json({
        success: true,
        message: 'Berhasil mengambil hewan kesayangan',
        data: result,
      });
    } catch (err) {
      next(err);
    }
  },

  updatePersiaToMaineCoon(req, res, next) {
    try {
      const result = petService.updatePersiaToMaineCoon();

      res.status(200).json({
        success: true,
        message: 'Berhasil mengganti ras kucing Persia menjadi Maine Coon',
        data: result,
      });
    } catch (err) {
      next(err);
    }
  },

  countByType(req, res, next) {
    try {
      const result = petService.countByType();

      res.status(200).json({
        message: 'Berhasil menghitung jumlah hewan berdasarkan jenis',
        data: result,
      });
    } catch (err) {
      next(err);
    }
  },

  getPalindromePetNames(req, res, next) {
    try {
      const result = petService.getPalindromePetNames();

      res.status(200).json({
        success: true,
        message: 'Berhasil mengambil hewan dengan nama yang palindrome',
        data: result,
      });
    } catch (err) {
      next(err);
    }
  },
};

export default petController;
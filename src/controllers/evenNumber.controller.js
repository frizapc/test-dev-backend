import evenNumberService from '../services/evenNumber.service.js';

const evenNumberController = {
  getAll(req, res, next) {
    try {
      const data = evenNumberService.getAll();

      res.status(200).json({
        success: true,
        message: 'Berhasil mengambil data angka genap',
        data: data,
      });
    } catch (err) {
      next(err);
    }
  },
};

export default evenNumberController;

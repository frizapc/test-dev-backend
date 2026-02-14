import caseService from '../services/case.service.js';

const caseController = {
  getAll(req, res, next) {
    try {
      const result = caseService.getAll();

      res.status(200).json({
        success: true,
        message: 'Berhasil mengambil data',
        data: result,
      });
    } catch (err) {
      next(err);
    }
  },
};

export default caseController;

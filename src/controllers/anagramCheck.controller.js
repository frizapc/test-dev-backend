import anagramCheckService from '../services/anagramCheck.service.js';

const anagramCheckController = {
  checkAnagram(req, res, next) {
    try {
      const data = req.body;
      anagramCheckService.checkAnagram(data);

      res.status(200).json({
        success: true,
        message: 'Kata tersebut adalah anagram',
      });
    } catch (err) {
      next(err);
    }
  },
};

export default anagramCheckController;

import isAnagram from '../utils/isAnagram.js';
import BadRequestException from '../exceptions/badRequest.exception.js';

const anagramCheckService = {
  checkAnagram(data) {
    const { asli, anagram } = data;

    if (!asli || typeof asli !== 'string') 
      throw new BadRequestException('Input tidak valid');
    if (!anagram || typeof anagram !== 'string')
      throw new BadRequestException('Input tidak valid');

    const result = isAnagram(asli, anagram);

    if (!result) {
      throw new BadRequestException('Bukan anagram');
    }

    return {
      result
    };
  },
};

export default anagramCheckService;

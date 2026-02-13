import fs from 'fs';
import path from 'path';
import sumEvenNumbers from '../utils/sumEvenNumbers.js';
import BadRequestException from '../exceptions/badRequest.exception.js';
const filePath = path.resolve('src/data/evenNumbers.json');

const evenNumberService = {
  getAll() {
    const raw = fs.readFileSync(filePath);
    const parsed = JSON.parse(raw);

    const evenNumbers = parsed.filter((num) => {
      return num % 2 === 0;
    });
    
    const sum = sumEvenNumbers(evenNumbers);

    if (!sum) {
      throw new BadRequestException('Input tidak valid');
    }

    return {
      angka: evenNumbers,
      total: sum,
    };
  },
};

export default evenNumberService;

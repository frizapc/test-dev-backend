import fs from 'fs';
import path from 'path';
import BadRequestException from '../exceptions/badRequest.exception.js';
import generateId from '../utils/generateId.js';
import wordSeparator from '../utils/wordSeparator.js';
import isPolindrome from '../utils/isPolindrome.js';
const filePath = path.resolve('src/data/pets.json');

const petService = {
  getAll() {
    const raw = fs.readFileSync(filePath);
    return JSON.parse(raw);
  },

  create(data) {
    const { jenis, ras, nama, karakteristik, isFavorite } = data;

    // validasi input wajib
    if (!jenis || !ras || !nama || !karakteristik) {
      throw new BadRequestException(
        'Input Jenis, Ras, Nama & Karakteristik wajib diisi',
      );
    }

    // 1. baca data lama
    const raw = fs.readFileSync(filePath);
    const pets = JSON.parse(raw);

    // 2. buat object baru
    const newPet = {
      id: generateId(),
      jenis,
      ras,
      nama,
      karakteristik: karakteristik ? wordSeparator(karakteristik) : [],
      isFavorite: isFavorite ?? false,
    };

    // 3. push ke array
    pets.push(newPet);

    // 4. simpan kembali ke file
    fs.writeFileSync(filePath, JSON.stringify(pets, null, 2));

    return newPet;
  },

  getFavorites(sort = 'asc') {
    // ambil semua data
    const raw = fs.readFileSync(filePath);
    const pets = JSON.parse(raw);

    // filter hewan kesayangan
    let favorites = pets.filter((pet) => pet.isFavorite === true);

    // sorting
    favorites.sort((a, b) => {
      if (sort === 'desc') {
        return b.nama.localeCompare(a.nama);
      }
      return a.nama.localeCompare(b.nama);
    });

    return favorites;
  },

  updatePersiaToMaineCoon() {
    // ambil semua data
    const raw = fs.readFileSync(filePath);
    const pets = JSON.parse(raw);

    // cari & update
    let updatedCount = 0;
    const updatedPets = pets.map((pet) => {
      if (pet.jenis === 'kucing' && pet.ras === 'Persia') {
        updatedCount++;
        return {
          ...pet,
          ras: 'Maine Coon',
        };
      }
      return pet;
    });

    // simpan perubahan
    fs.writeFileSync(filePath, JSON.stringify(updatedPets, null, 2));

    return {
      message: `${updatedCount} data berhasil diperbarui`,
      totalUpdated: updatedCount,
    };
  },

  countByType() {
    // baca data
    const raw = fs.readFileSync(filePath);
    const pets = JSON.parse(raw);

    // hitung jumlah berdasarkan jenis
    const result = pets.reduce((acc, pet) => {
      const jenis = pet.jenis;

      if (!acc[jenis]) {
        acc[jenis] = 0;
      }

      acc[jenis] += 1;
      return acc;
    }, {});

    return result;
  },

  getPolindromePetNames() {
    // baca data
    const raw = fs.readFileSync(filePath);
    const pets = JSON.parse(raw);

    const result = pets
      .filter((pet) => isPolindrome(pet.nama))
      .map((pet) => ({
        id: pet.id,
        nama: pet.nama,
        panjangNama: pet.nama.length,
      }));
    
    return result;
  },
};

export default petService;

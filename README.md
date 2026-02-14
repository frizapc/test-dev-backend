Promp ChatGPT:

```bash
Saya mengubah seperti ini namun ia malah melakukan override seluruhnya
create(data) {
    const { jenis, ras, nama, karakteristik, isFavorite } = data;

    // validasi input wajib
    if (!jenis || !ras || !nama || !karakteristik) {
      throw new BadRequestException(
        'Input Jenis, Ras, Nama & Karakteristik wajib diisi',
      );
    }

    const pets = {
      id: generateId(),
      jenis,
      ras,
      nama,
      karakteristik: karakteristik || [],
      isFavorite: isFavorite ?? false,
    };

    fs.writeFileSync('src/data/pets.json', JSON.stringify(pets, null, 2));

    return pets;
},
Buatkan util untuk separated karakteristik berdasarkan koma
```

```bash
Buat fungsi untuk mengecek hewan peliharaan esa yang mengandung kata palindrome beserta panjang string dari namanya
```

```bash
const normalized = text.toLowerCase().replace(/\s/g, '');
const reversed = normalized.split('').reverse().join('');
Mengapa perlu replace splite dan join 
```

```bash
looping array yang mengembalikan array baru
```

```bash
Ini adalah bagian dari util saya, dan saya perlu menghentikan proses ketika salah satu input bukan sebuah angka
return input
  .reduce((acc, number) => {
    if(isNaN(number)) return false;
    return acc += number;
  }, 0);
```

```bash
Apa itu anagram
```

```bash
Buatkan service untuk transformasi case.json ke expectation.json
```

```bash
Namun data untuk code hewan dan sayur jadi tidak ascending, tolong perbaiki
```
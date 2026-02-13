const wordSeparator = (input) => {
  // jika sudah array, langsung kembalikan
  if (Array.isArray(input)) {
    return input;
  }

  // pisahkan berdasarkan koma
  return input
    .split(',')
    .map((item) => item.trim()) // hapus spasi
    .filter((item) => item.length > 0); // buang kosong
};

export default wordSeparator;

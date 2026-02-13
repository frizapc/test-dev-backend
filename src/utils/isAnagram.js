const isAnagram = (asli, anagram) => {
  const normalizedAsli = asli
    .toLowerCase()
    .replace(/\s/g, '')
    .split('')
    .sort((a, b) => a.localeCompare(b))
    .join('');

  const normalizedAnagram = anagram
    .toLowerCase()
    .replace(/\s/g, '')
    .split('')
    .sort((a, b) => a.localeCompare(b))
    .join('');
    
  return normalizedAsli === normalizedAnagram;
};

export default isAnagram;

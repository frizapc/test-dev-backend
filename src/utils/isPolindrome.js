const isPalindrome = (text) => {
  if (!text || typeof text !== 'string') return false;

  const normalized = text.toLowerCase().replace(/\s/g, '');
  const reversed = normalized.split('').reverse().join('');

  return normalized === reversed;
};

export default isPalindrome;

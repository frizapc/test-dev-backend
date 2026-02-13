const isPalindrome = (text) => {
  const normalized = text.toLowerCase().replace(/\s/g, '');
  const reversed = normalized.split('').reverse().join('');

  return normalized === reversed;
};

export default isPalindrome;

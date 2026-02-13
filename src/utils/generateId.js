const generateId = () => {
  const randomThreeDigits = Math.floor(100 + Math.random() * 900);

  const timestamp = Date.now();

  return `${randomThreeDigits}-${timestamp}`;
};

export default generateId;

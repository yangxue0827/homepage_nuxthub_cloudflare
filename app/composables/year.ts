const generateYearsArray = (startYear = 2019) => {
  const currentYear = new Date().getFullYear();
  return ['ALL', ...Array.from(
    { length: currentYear - startYear + 1 },
    (_, index) => currentYear - index
  ).sort((a, b) => b - a)];
};

export default generateYearsArray;

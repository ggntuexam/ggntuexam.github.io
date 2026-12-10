const plural = (n, forms) =>
  forms[
    n % 10 === 1 && n % 100 !== 11
      ? 0
      : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)
        ? 1
        : 2
  ];
const qLabel = (n) => `${n} ${plural(n, ['вопрос', 'вопроса', 'вопросов'])}`;
const minutes = (n) => `${n} мин`;
const shuffle = (list) => {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};
export { plural, qLabel, minutes, shuffle };

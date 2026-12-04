export const practicePage = (q = '') =>
  `https://thedappled.com/testing/parameterize/lab?a=${process.env.Parameterised_Token}${q}`;

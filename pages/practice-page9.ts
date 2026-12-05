export const practicePage = (q = '') =>
    `/testing/parameterize/lab?a=${process.env.Parameterised_Token}${q}`;
  
const getFibonacci = (n) => {
  if (typeof n !== 'number' || n <= 0) return [];
  if (n === 1) return [0];
  const seq = [0, 1];
  while (seq.length < n) {
    seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
  }
  return seq;
};

const isPrime = (num) => {
  if (typeof num !== 'number' || num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
};

const getPrimes = (arr) => {
  if (!Array.isArray(arr)) return [];
  return arr.filter(num => typeof num === 'number' && Number.isInteger(num) && isPrime(num));
};

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const lcm = (a, b) => Math.abs((a * b) / gcd(a, b));

const getLCM = (arr) => {
  if (!Array.isArray(arr) || arr.length === 0) return null;
  let res = arr[0];
  for (let i = 1; i < arr.length; i++) {
    res = lcm(res, arr[i]);
  }
  return res;
};

const getHCF = (arr) => {
  if (!Array.isArray(arr) || arr.length === 0) return null;
  let res = arr[0];
  for (let i = 1; i < arr.length; i++) {
    res = gcd(res, arr[i]);
  }
  return res;
};

module.exports = {
  getFibonacci,
  isPrime,
  getPrimes,
  getLCM,
  getHCF,
  gcd,
  lcm
};

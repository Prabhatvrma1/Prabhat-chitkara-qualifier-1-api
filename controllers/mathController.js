const { OFFICIAL_EMAIL } = require('../config');
const { getFibonacci, getPrimes, getLCM, getHCF } = require('../utils');

function ensureArray(arr, name) {
  if (!Array.isArray(arr)) {
    const err = new Error(`Invalid input for ${name}. Must be an array.`);
    err.statusCode = 400;
    throw err;
  }
  if (arr.length === 0) {
    const err = new Error(`Invalid input for ${name}. Array cannot be empty.`);
    err.statusCode = 400;
    throw err;
  }
}

exports.handleFibonacci = (value) => {
  const n = parseInt(value);
  if (isNaN(n) || n < 0) {
    const err = new Error('Invalid input for fibonacci. Must be a non-negative integer.');
    err.statusCode = 400;
    throw err;
  }
  return getFibonacci(n);
};

exports.handlePrime = (arr) => {
  if (!Array.isArray(arr)) {
    const err = new Error('Invalid input for prime. Must be an array.');
    err.statusCode = 400;
    throw err;
  }
  return getPrimes(arr);
};

exports.handleLCM = (arr) => {
  ensureArray(arr, 'lcm');
  return getLCM(arr);
};

exports.handleHCF = (arr) => {
  ensureArray(arr, 'hcf');
  return getHCF(arr);
};

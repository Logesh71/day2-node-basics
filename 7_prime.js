const { isPrime } = require('./helpers');
const prompt = require('prompt-sync')();
const num = parseInt(prompt('Enter the num :'));
console.log(isPrime(num) ? 'This is a Prime num' : 'This is not a Prime num');
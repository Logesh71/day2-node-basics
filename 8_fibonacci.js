const {fibonacci} = require('./helpers');
const prompt = require('prompt-sync')();
const n  = parseInt(prompt('Enter the num of terms :'));
console.log('Fibonacci series :',fibonacci(n).join(' ,'));
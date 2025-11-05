const prompt = require('prompt-sync')();
const a = parseInt(prompt('Enter the first num :'));
const b = parseInt(prompt('Enter the second num :'));
const c = parseInt(prompt('Enter the third num :'));
const max = Math.max(a, b, c);
console.log('Max num is ' + max);
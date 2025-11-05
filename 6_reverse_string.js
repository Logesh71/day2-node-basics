const reverseString = require('./helpers');
const prompt = require("prompt-sync")();
const str = prompt('Enter a string :');
const rev = reverseString(str);
console.log('Reversed str :', rev);

if (str === rev) {
    console.log('Its a palindrome');

}
else {
    console.log('Not a palindrome');
}

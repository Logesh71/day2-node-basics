const prompt = require('prompt-sync')();
const num = parseInt(prompt('Enter a number :'));
if (num % 2 == 0) {
    console.log('Its a even num');
}
else {
    console.log('its a odd num');
}
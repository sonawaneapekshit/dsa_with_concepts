// palindrome number
let num = 1222231;
let original = num;
let reverse = 0;
let lastDigit = null;
while (num > 0) {
  lastDigit = num % 10;
  reverse = reverse * 10 + lastDigit;
  num = Math.floor(num / 10);
}

if (original === reverse) {
  console.log('Number is palindorme');
  return 0;
}

console.log('Number is not a palindorme');

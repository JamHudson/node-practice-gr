/* 4. Write a program that checks if a given string is a palindrome (using a loop).
A palindrome is a word, number, or other sequence of characters that reads the same forward and backward (assume there will be no spaces, tabs or punctuation).
*/

function checkPalindrome(textInput) {
    // Create a copy of the string backwards
    let reversedString = "";
    for (let i=textInput.length-1; i>=0;i--) {
        let char = textInput[i];
        reversedString+=char;
    }
    let isPalindrome = reversedString === textInput;
    
    return isPalindrome;
}

// Test for palindrome

let testString = "racecar"; // true
let testString2 = "hello"; // false

// TODO: display the result of the test strings in the console
let isPalindrome1 = checkPalindrome(testString);
let isPalindrome2 = checkPalindrome(testString2);

console.log("Is " + testString + " a palindrome? " + isPalindrome1);
console.log("Is " + testString2 + " a palindrome? " + isPalindrome2);
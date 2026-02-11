// 1. Calculate the sum of all numbers in an array (using a loop)

function sumArray(array) {
    let totalNum = 0;
    for (num of array) {
        totalNum += num;
    }
    return totalNum;
}

// Test for sum array
let testArray = [1, 2, 3, 4, 5]; // 15
let sum = sumArray(testArray);

// TODO: display the sum of the array in the console
console.log(sum);
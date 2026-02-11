// 2. Find the largest number in an array (using a loop)

    // I LOVE CHAMPION LOOPS!!!!!!!!
function findLargest(array) {
    let largest = 0;
    for (num of array) {
        if (num > largest) {
            largest = num;
        }
    }
    return largest;
}

// Test for find largest
let testArray2 = [1, 4, 5, 4, 3]; // 5

let largestNum = findLargest(testArray2);

// TODO: display the largest number in the array in the console
console.log(largestNum);
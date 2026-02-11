// 3. Remove duplicates from an array (using a loop). FYI: array.includes(element) checks if an element is in an array


function removeDuplicates(array) {
    let newArray = [];

    for (num of array) {
        if (newArray.includes(num)) continue;
        else newArray.push(num);
    }

    return newArray;
}

// Test for remove duplicates

let testArray3 = [1, 2, 3, 4, 5, 1, 2, 3, 4, 5]; // [1, 2, 3, 4, 5]

let uniqueArray = removeDuplicates(testArray3);

// TODO: display the array with duplicates removed in the console

console.log(uniqueArray);
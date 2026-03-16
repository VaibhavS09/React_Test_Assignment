// //Task 1
// // concise method using built-in array function
// function reverseString(str) {
//     return str.split("").reverse().join("");
// }

// // Example usage:
// console.log(reverseString("hello")); // Output: "olleh"

// //split("") -> converts string to array
// //reverse() -> reverses the array
// //join("") -> converts array back to string




//Task 2- write a function to remove duplicates from an array.

// function removeDuplicates(arr) {
//     return [...new Set(arr)];
// }

// // Example usage:

// console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5])); // Output: [1, 2, 3, 4,5]

// // set automatically removes duplicates
// // spread operator is used to convert the set back to an array


// Task 3- Write a function that return the sum of numbers in an array.

// function sumArray(arr) {
//     return arr.reduce((sum, num) => sum + num, 0);
// }

// console.log(sumArray([5,10,15]));

// //reduce() accummaltes value of array.




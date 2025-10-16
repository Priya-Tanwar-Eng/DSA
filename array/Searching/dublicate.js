//Find first occurrence of a number in an array with duplicates [10, 20, 20, 30, 40]
const firstOccurrence = (arr, target) => {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) return i;
    }
    return -1;
}
console.log(firstOccurrence([10, 20, 20, 30, 40], 20)); // 1


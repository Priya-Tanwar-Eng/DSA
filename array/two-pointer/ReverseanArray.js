// Reverse an array without using extra space.

function reverseArray (arr){
    let left = 0;
    let right = arr.length-1;
    while(left < right){
        [arr[left], arr[right]] = [arr[right], arr[left]];
        left++
        right--
    }

    return arr
}

console.log(reverseArray([1, 2, 3, 4, 5])); // [5,4,3,2,1]
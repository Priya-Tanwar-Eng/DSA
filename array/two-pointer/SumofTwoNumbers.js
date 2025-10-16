// Find if there exists a pair in a sorted array that adds up to a given target.
// Input: [1, 2, 3, 4, 6], target = 6
// Output: true (because 2 + 4 = 6)


function hasPairWithSum(arr, target){
    let left = 0;
    let right = arr.length-1
    while(left < right){
        let sum = arr[left]+arr[right];
        if(sum === target) return true;
        else if(sum <target) left++;
        else right--
    }
    return false
}

console.log(hasPairWithSum([1, 2, 3, 4, 6],6))
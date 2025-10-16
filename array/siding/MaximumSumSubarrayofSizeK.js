// Find maximum sum of any subarray of size k.
function maxSubarraySum(arr,k){
    let maxSum = 0;
    let windowSum = 0;
    for(let i=0;i<k;i++){
        windowSum  += arr[i];
    }

    maxSum = windowSum;

    for(let j=k;j<arr.length;j++){
        windowSum += arr[j] - arr[j-k];
        maxSum = Math.max(maxSum,windowSum)
    }
    return maxSum
}

console.log(maxSubarraySum([2, 1, 5, 1, 3, 2], 3)); // 9

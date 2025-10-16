// Find the length of the smallest contiguous subarray whose sum ≥ target.

function smallestSubarrayWithSum(arr, target) {
    let start = 0, end = 0;
    let sum = 0;
    let minLen = Infinity;

    while (end < arr.length) {
        sum += arr[end];

        while (sum >= target) {
            minLen = Math.min(minLen, end - start + 1);
            sum -= arr[start];
            start++;
        }

        end++;
    }

    return minLen === Infinity ? 0 : minLen;
}

console.log(smallestSubarrayWithSum([2,3,1,2,4,3], 7)); // 2

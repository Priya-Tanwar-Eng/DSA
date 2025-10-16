// Compare adjacent elements and swap if in wrong order.
// Largest element “bubbles” to the end each pass.
// Time Complexity: O(n²)

let arr = [5, 2, 8, 1, 4];

for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - 1 - i; j++) {
        if (arr[j] > arr[j + 1]) {
            // swap
            let temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;
        }
    }
}

console.log(arr); // [1, 2, 4, 5, 8]

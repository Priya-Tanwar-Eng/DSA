 //Find the minimum element from unsorted part and place it at the beginning.
 // Time Complexity: O(n²)

 let arr = [5, 2, 8, 1, 4];

for (let i = 0; i < arr.length - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < arr.length; j++) {
        if (arr[j] < arr[minIndex]) {
            minIndex = j;
        }
    }
    // swap
    let temp = arr[i];
    arr[i] = arr[minIndex];
    arr[minIndex] = temp;
}

console.log(arr); // [1, 2, 4, 5, 8]

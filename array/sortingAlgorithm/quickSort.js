//Pick a pivot, place smaller elements left, larger elements right, then recursively sort.
//Time Complexity: O(n log n) average, O(n²) worst

function quickSort(arr) {
    if (arr.length <= 1) return arr;

    let pivot = arr[arr.length - 1];
    let left = [], right = [];

    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] < pivot) left.push(arr[i]);
        else right.push(arr[i]);
    }

    return [...quickSort(left), pivot, ...quickSort(right)];
}

console.log(quickSort([5, 2, 8, 1, 4])); // [1, 2, 4, 5, 8]

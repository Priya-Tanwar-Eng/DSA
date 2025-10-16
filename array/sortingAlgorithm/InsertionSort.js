//Take each element and insert it in correct position in sorted part.
//Time Complexity: O(n²)

let arr = [5, 2, 8, 1, 4];

for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;

    // move elements greater than key to right
    while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        j--;
    }
    arr[j + 1] = key;
}

console.log(arr); // [1, 2, 4, 5, 8]

// Create a function insertAt(arr, index, value) that adds an element at a specific index
const insertAt = (arr, index, value) => {
    for(let i = arr.length; i>index;i--){
        arr[i] = arr[i-1];
    }
    arr[index] = value;
    return arr;
}

console.log(insertAt([10,20,30,40], 2, 25)); 
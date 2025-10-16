//Manually delete element at index 2 using loop

let arr = [10, 20, 30, 40];
let index = 2;
for(let i=index; i<arr.length-1; i++){
    arr[i]= arr[i+1];
}
arr.length = arr.length - 1;
console.log(arr);
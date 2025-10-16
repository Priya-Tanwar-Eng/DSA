//Manually insert 15 at index 1 using loop (without push/splice)

let arr = [10, 20, 30, 40];
let index = 1;
for(let i = arr.length; i > index; i--){
    arr[i] = arr[i-1];
}
arr[index] = 15;
console.log(arr);
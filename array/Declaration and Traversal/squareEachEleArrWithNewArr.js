let arr = [10, 20, 30, 40];
// 1st way - using for loop
let newArr = [];
for(let i=0;i<arr.length;i++){
    newArr.push(arr[i] * arr[i]);
}
console.log(newArr);
// 2nd way - using map function
let newArr1 = arr.map((ele)=> ele * ele);
console.log(newArr1);

// 3rd way - using for of loop
let newArr2 = [];
for(let value of arr){
    newArr2.push(value * value);
}
console.log(newArr2);
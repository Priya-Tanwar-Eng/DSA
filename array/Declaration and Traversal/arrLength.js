//Find the length of an array without using .length

let arr = [10, 20, 30, 40];
//1st way - using .length
console.log(arr.length); 
//2nd way - using for loop
let len = 0; 
arr.forEach(function(element){
     len++;
});

console.log(len);   
//3rd way - using for of loop
let length = 0;
for(let value of arr){
    length++;
}
console.log(length);
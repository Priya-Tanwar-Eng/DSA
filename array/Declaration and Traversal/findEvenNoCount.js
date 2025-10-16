// Count how many numbers are even in an array

let arr = [10, 21, 30, 41, 50, 61];
let count = 0;
for(let i=0;i<arr.length;i++){
    if(arr[i] % 2 === 0){
        count++;
    }
}
console.log(count);

// second solution

let countEven = arr.filter((ele)=> ele % 2 === 0).length;
console.log(countEven);
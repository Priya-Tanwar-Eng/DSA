//Check if 17 exists in [2, 4, 6, 8, 10]
let arr = [2, 4, 6, 8, 17,18];
let num = 17;
function numberExists(arr, num){
    let start = 0;
    let end = arr.length - 1;
    if(arr.length === 0) return false;
    while(start <= end){
        let mid = Math.floor((start + end)/2);
        if(arr[mid]===num) return true;
        else if(arr[mid] < num) start = mid+1;
        else end = mid - 1;
    }
    return false;
}

console.log(numberExists(arr, num)); //true
console.log(numberExists(arr, 20)); //false
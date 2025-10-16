// Use binary search to find 30 in [10, 20, 30, 40, 50]

let arr = [10, 20, 30, 40, 50];
let target = 30;

const binarySearch = (arr, target) => {
    let left = 0;
    let right = arr.length -1;
    while(left <=  right){
        let mid = Math.floor((left + right)/2);
        if(arr[mid] === target) return mid;
        else if(arr[mid] < target) left = mid + 1;
        else right = mid - 1;   
    }
    return -1;
}

console.log(binarySearch(arr, target)); //2
console.log(binarySearch(arr, 100)); //-1
//Find index of element 50 in [5, 10, 15, 20, 25, 50] using linear search
const  targetLinearSearch = (arr, target) => {
    for(let i=0;i<arr.length;i++){
        if(arr[i] === target) return i;
    }

    return -1;
}

console.log(targetLinearSearch([5, 10, 15, 20, 25, 50], 50)); //5
console.log(targetLinearSearch([5, 10, 15, 20, 25, 50], 100)); //-1 
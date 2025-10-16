// Move all 0’s to end without changing order of other elements.
function moveZeros(arr){
    let left = 0
    for(let i=0;i<arr.length;i++){
       if(arr[i] !== 0){
        [arr[left],arr[i]] = [arr[i],arr[left]]
        left++
       }
    }
    return arr
}
console.log(moveZeros([0,1,0,3,12])); // [1,3,12,0,0]
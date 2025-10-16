//Remove duplicates in-place and return the new length.

function removeDuplicates(arr){ 
   let i = 0;
   for(let r=0; r<arr.length;r++){
     if(arr[i] !== arr[r]){
        i++;
        arr[i] = arr[r]
     }
   }

   return arr.slice(0, i+1);
   
}

console.log(removeDuplicates([1,1,2,2,3,4,4])); // [1,2,3,4]
// Print all elements of an array using different loops

let arr = [10, 20, 30, 40];
//1st way - for loop
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}
//2nd way - for of loop
for(let element of arr){
    console.log(element);
}
//3rd way - forEach loop
arr.forEach(function(element){
    console.log(element);
});


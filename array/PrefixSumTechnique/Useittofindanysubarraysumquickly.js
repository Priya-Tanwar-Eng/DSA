// let arr = [2, 4, 6, 8, 10];

// let prefix = [];

// prefix[0] = arr[0];
// for (let i = 1; i < arr.length; i++) {
//     prefix[i] = prefix[i - 1] + arr[i];
// }

// // console.log(prefix); // [2, 6, 12, 20, 30]


// function subarraySum(prefix, l, r) {
//     if (l === 0) return prefix[r];
//     return prefix[r] - prefix[l - 1];
// }

// console.log(subarraySum(prefix, 1, 3)); // 18 (4 + 6 + 8)


let arr = [2, 4, 6, 8, 10];
let prefix = [];

prefix[0] = arr[0];
for (let i = 1; i < arr.length; i++) {
    prefix[i] = prefix[i - 1] + arr[i];
}

let queries = [[0, 2], [1, 4], [2, 3]];

for (let [l, r] of queries) {
    let sum = l === 0 ? prefix[r] : prefix[r] - prefix[l - 1];
    console.log(`Sum from ${l} to ${r}: ${sum}`);
}

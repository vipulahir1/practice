// const arr = [1, 2, 3, 4, 5]
// arr.forEach(function(num) {
//     console.log(num * 3);
    
// })


// const arr = [1, 2, 3, 4, 5, 10]
// const newarr = arr.map(function(num){
//     num = num + 2
//     return num
// })

// console.log(newarr);


// const arr = [1, 2, 3, 4, 5, 10]
// const newarr = arr.filter(function(num){
//     num = num % 2 === 0
//     return num
// })

// console.log(newarr);

const arr = [1, 2, 3, 4, 5]
const newarr = arr.reduce(function(a, b){
    return a * b;
}, 2)

console.log(newarr);
// function greeting(name){
//     console.log(`Good morning ${name}`)
// }

// greeting("ali")
// greeting("umar")
// greeting("hamza")

// argument, parameter

// function addTwoNumber(a,b){
//     console.log(a+b)
// }

// addTwoNumber(8,9)
// addTwoNumber(3,4)
// addTwoNumber(1,2)
// addTwoNumber(8,2)
// addTwoNumber(7,7)


// function calculate(a,b,op){
//     if(op === "+"){
//         console.log(a+b)
//     } else if(op === "-"){
//         console.log(a-b)
//     } else if(op === "*"){
//         console.log(a*b)
//     } else if(op === "/"){
//         console.log(a/b)
//     } else {
//         console.log("Invalid")
//     }
// }
// calculate(8,4,"-")

// 9 X 1 = 9
// 9 X 2 = 18
// let table = 9
// for(let i = 1; i <= 20; i++){
//     console.log(`${table} X ${i} = ${table * i}`)
// }
// printTable(9, 14)
// printTable(11, 12)

// const printTable = (table, limit) => {
//     for (let i = 1; i <= limit; i++) {
//         console.log(`${table} X ${i} = ${table * i}`)
//     }
// }

// printTable(9,14)


// const addThreeNumbers = (a,b,c) => {
//     console.log(a+b+c)
// }


// const addThreeNumbers = (a,b,c) => a+b+c
// console.log(addThreeNumbers(8,9,9));

// const ans = addThreeNumbers(6,9,1)
// console.log(ans);

// const calculate = (...nums) => {
//     let sum = 0;
//     for(let i = 0 ;i < nums.length; i++) {
//         sum = sum + nums[i]
//     } 
//     console.log(sum)
// }
// calculate(8,5,4)
// calculate(6,8,2,9)
// calculate(6,2)
// calculate(9,1,2,3,6)



// const arr = [8,6,9,7]
// let sum = 0
// for(let i = 0 ; i < arr.length; i++){
//     sum = sum + arr[i]
// }
// console.log(sum)

// const add = (a,b = 6) => {
//     console.log(a,b)
    
// }

// add(7)
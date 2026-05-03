// console.log("Loops")
// console.log(1)
// console.log(2)
// console.log(3)
// console.log(4)
// console.log(5)
// console.log(6)

// for, do while, while

// for of, for in , for Each

// for
// for(let i = 1; i < 10; i++){
//     console.log(i)
// }



// for(let i = 12; i <= 48; i+=2){
//     console.log(i)
// }

//  9 X 1 = 9
// 9 X 2 = 18
// 9 X 10 = 90

// let table = 9
// for(let i = 1; i <= 10; i++){
//     console.log(table , " X " , i + " = " , table * i)
//     // console.log(`${table} X ${i} = ${table*i}`);
// }

// for(let i = 0; i <= 10; i++){
//     console.log(i)
// }

// for(let i = 1; i <= 10; i++){
//     if(i === 7){
//         break
//     } else {
//         console.log(i);
        
//     }
// }

// for(let i = 1; i <= 10; i++){
//     if(i === 7){
//         continue
//     } else {
//         console.log(i);
        
//     }
// }

// 9 - 81

// 21

// for( let i = 9; i <= 81; i++){
//     if(i % 3 === 0 && i % 7 === 0){
//         if(i === 42){
//             continue
//         }
//         console.log(i)
//     }
// }

// let i = 1
// while(i <= 10){
//     console.log(i)
//     i++
// }

let guessNum = Number(prompt("Enter a number"))
let sceretNo = 10

while(guessNum !== sceretNo){
    if(guessNum > sceretNo){
        alert("Too high guess another one")
        guessNum = Number(prompt("Guess again"))
    } else if ( guessNum < sceretNo){
        alert("Too low guess another one")
        guessNum = Number(prompt("Guess again"))
    }
}

alert("Correct")
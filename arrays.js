// const students = ["abc", "def", 23, 5.10, true, ["gtf", "yyg"]];

// // console.log(students[0]);
// // console.log(students[1]);
// // console.log(students[2]);
// // console.log(students[3]);
// // console.log(students[4]);
// // console.log(students[5]);

// for(let i = 0; i < students.length ; i++){
//     console.log(students[i])
// }


// const marks = [5,8,3,9,2,6];

// for(let i = 0; i < marks.length; i++){
//     if(marks[i] >= 5){
//         console.log(marks[i] ** 3)
//     }
// }


// const students = ["ali", "aqeel", "hamza", "jeff"];

// for(let i = 0; i < students.length; i++){
//     if(students[i][0] === "a" || students[i][0] === "A"){
//         console.log(students[i])
//     }
// }

// for of, for in, for Each


// const marks = [5,8,3,9,2,6];

// for(let mark of marks){
//     console.log(mark);
    
// }

// const students = ["ali", "aqeel", "hamza", "jeff"];

// for(let student of students){
//     if(student[0] === "a" || student[0] === "A"){
//         console.log(student)
//     }
// }

// const marks = [5,8,3,9,2,6];

// for(let i in marks){
//     console.log(i);
// }

// for Each loop

// const marks = [5,8,3,9,2,6];

// marks.forEach((mark) => {
//     console.log(mark);
// })

// const marks = [1,7,2,8,9,3,2]


// const newMarks = marks.map((mark) => {
//     return mark**3
// })

// console.log(newMarks)

// const newMarks = marks.filter((mark)=>{
//     return mark > 5
// })

// console.log(newMarks)

// const total = marks.reduce((acc, val) => {
//     return acc + val
// },10)

// console.log(total)

// 0 + 1 = 1
// 1 + 7 = 8
// 8 + 2 = 10
// 10 + 8 = 18
// 18 + 9 = 27
// 27 + 3 = 30
// 30 + 2 = 32



// const marks = [7,2,1,3,7,3,8,4,9,6];

// const total = marks.filter(mark => mark > 3).map(item => item ** 3).reduce((acc, val) => acc + val, 0)

// console.log(total)

const students = ["abc", 23, true, 5.10];

console.log(students[0])
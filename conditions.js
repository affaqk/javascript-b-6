// let age = 16;

// if( age >= 18 ){
//     console.log("You can cast vote")
// } else {
//     console.log("You cant")
// }

// console.log("outside of if")

// let isLoggedIn = false
// if(isLoggedIn){
//     console.log("Redirect to home page")
// } else {
//     console.log("Not allowed")
// }

// let num = 8;
// if(num %2 === 0){
//     console.log("even")
// } else {
//     console.log("odd")
// }

// if(num > 0){
//     console.log("positive")
// } else if(num === 0){
//     console.log("0")
// } else {
//     console.log("Negative")
// }

// let age = 18
// let cnic = false;

// if (age >= 18) {
//     console.log("Age is fine")
//     if (cnic) {
//         console.log("Allowed for driving license")
//     } else {
//         console.log("Age is fine but dont have an id card");
//     }
// } else {
//     console.log("under age")
// }

let day = Number(prompt("Enter day"));

switch(day){
    case 1:
        console.log("Today is Monday");
        break;
    case 2:
        console.log("Today is tuesday");
        break;
    case 3:
        console.log("Today is wednesday");
        break;
    case 4:
        console.log("Today is thursday");
        break;
    case 5:
        console.log("Today is friday");
        break;
    case 6:
        console.log("Today is saturday");
        break;
    case 7:
        console.log("Today is sunday")
        break;
    default:
        console.log("Invalid")
}
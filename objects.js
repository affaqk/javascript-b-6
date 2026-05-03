// let student = {
//     name : "abc",
//     age : 22,
//     university : "Nust",
//     hobbies: ["golf", "horse riding"],
//     address : {
//         city : "islamabad",
//         street : 27
//     }
// }

// for(let i in student){
//     console.log(i, student[i])
// }


const products = [
    {
        title: "Iphone 13 pro",
        price: 150000,
        color: "gray",
        category: "electronics"
    }, {
        title: "Mac 2019",
        price: 160000,
        color: "white",
        category: "electronics"
    }, {
        title: "t shirt",
        price: 12000,
        color: "black",
        category: "clothings"
    }, {
        title: "belt",
        price: 6000,
        color: "green",
        category: "clothings"
    }, {
        title: "pant",
        price: 5000,
        color: "white",
        category: "clothings"
    }
]

// products.map(product => console.log(product.title, product.color))

// const filteredProducts = products.filter(product => product.price >= 10000)
// console.log(filteredProducts);


// filter between 10000 - 155000
// use map and reduce price 500
// use reduce to find total


const total = products.filter(product => product.price >= 10000 && product.price <= 155000).map(item => item.price -= 500).reduce((acc, val) => acc + val, 0)


console.log(total);

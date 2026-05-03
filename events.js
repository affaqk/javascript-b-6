// // onclick
// let heading = document.querySelector(".heading-1")
// let green = document.querySelector(".green")
// let blue = document.querySelector(".blue")

// green.addEventListener("click", ()=>{
//     heading.style.color = "green"
// })

// const changeBlueColor = () => {
//     heading.style.color = "blue"
// }

// blue.addEventListener("click", changeBlueColor)

const country = document.querySelector(".country")
let pakistan = document.querySelector(".pakistan")
let dubai = document.querySelector(".dubai")

pakistan.addEventListener("click", () => {
    country.src = "/images/pak.jpeg"
})

dubai.addEventListener("click", () => {
    country.src = "/images/download.jpeg"
})
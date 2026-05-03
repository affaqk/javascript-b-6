// const body = document.querySelector("body")
// const btn = document.querySelector(".color-btn")

// const changeColor = () => {
//     const red = Math.floor(Math.random() * 255)
//     const green = Math.floor(Math.random() * 255)
//     const blue = Math.floor(Math.random() * 255)
//     let color = `rgb(${red},${green},${blue})`
//     console.log(color);
    
//     body.style.backgroundColor = color
//     // console.log(red,green,blue);
    
// }

// btn.addEventListener("click", ()=> {
//     changeColor()
// })

const body = document.querySelector("body")
const btn = document.querySelector(".color-btn")

const changeColor = () => {
    const red = Math.floor(Math.random() * 255)
    const green = Math.floor(Math.random() * 255)
    const blue = Math.floor(Math.random() * 255)
    let color = `rgb(${red},${green},${blue})`
    console.log(color);
    
    body.style.backgroundColor = color 
}

let id = setInterval(()=>{
    changeColor()
},1000)

btn.addEventListener("click", ()=>{
    clearInterval(id)
})

// // const header = document.getElementById("header")
// // console.log(header)
// // header.style.color = "red"
 
//         // const  classselector = document.getElementsByClassName("classselector")
//         // console.log(classselector[0])
//         // classselector[0].style.color = "blue"
//         // const  harsh = document.getElementsByClassName("harsh")
//         // console.log(harsh[0])

//         // harsh[0].style.color = "yellow"  
//         // harsh[1].style.color = "yellow"

//         // const h3 = document.getElementsByClassName("h3")
//         // console.log(h3)

//         // const arr = Array.from(h3)
//         // arr.forEach((ele)=>{
//         //     ele.style.color = "green"
//         //     ele.style.background = "black"
//         // })


// const harsh = document.querySelectorAll(".harsh")
// console.log(harsh)
// harsh.forEach((ele)=>{
//     ele.style.color = "purple"
// })

// const h3 = document.querySelectorAll("h3")
// console.log(h3)
//  h3.forEach((ele)=>{
//     ele.style.color="pink"
//  })
//  const classselector = document.querySelectorAll(".classselector")
// console.log(classselector)
//  classselector.forEach((ele)=>{
//     ele.style.color = "blue"
//  })


const submitbtn = document.getElementById("submitbtn")
const output = document.getElementById("output")

console.log(username)
submitbtn.addEventListener("click",(e)=>{
const username = document.getElementById("username").value;
e.preventDefault();
output.innerHTML=username
})







// const header=document.querySelector("#header")
// header.addEventListener("click",()=>{
// header.textContent=" Adam How are you"})
// main.innerHTML="<h3> this is harshith</h3>"


// const outer=document.getElementById("outer")
// const harshith=document.getElementById("harshith");
// harshith.addEventListener("click",()=>{
// document.body.style.background="dark"
    
// })

// const mani=document.getElementById("mani");
// mani.addEventListener("click",()=>{
// document.body.style.background="light"})



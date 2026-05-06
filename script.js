const munbutton = document.getElementById("xxx");
const navlinks=document.getElementById("abc");
munbutton.addEventListener("click",()=>{
    navlinks.classList.toggle("active");

})
const bttn=document.getElementById("bttn");
bttn.addEventListener("click",()=>{
    bttn.style.backgroundColor="green";
    bttn.style.color="white";
bttn.addEventListener("dblclick",()=>{
    bttn.style.backgroundColor="pink";
    bttn.style.color="black"; 
bttn.addEventListener("mouseover",()=>{
    bttn.style.backgroundColor="yellow";
    bttn.style.color="black";
bttn.addEventListener("mouseout",()=>{  
    bttn.style.backgroundColor="pink";
    bttn.style.color="black";
bttn.addEventListener("mousedown",()=>{
    bttn.style.backgroundColor="red";
    bttn.style.color="white";
    bttn.trasform="scale(0.95)";
bttn.addEventListener("mouseup",()=>{
    bttn.style.backgroundColor="yellow";
    bttn.style.color="black";
    bttn.trasform="scale(1)";
bttn.addEventListener("contextmenu",(e)=>{
    e.preventDefault();
    bttn.style.backgroundColor="blue";
    bttn.style.color="white";
    bttn.trasform="rotate(10deg)";
bttn.addEventListener("wheel",()=>{
    bttn.style.backgroundColor="purple";
    bttn.style.color="white";
    bttn.trasform="rotate(-10deg)";
bttn.addEventListener("focus",()=>{
    bttn.style.backgroundColor="orange";
    bttn.style.color="white"; 
    bttn.trasform="scale(1.1)";  
bttn.addEventListener("mouseleave",()=>{
    bttn.style.backgroundColor="purple";
    bttn.style.color="black";
    bttn.trasform="rotate(0deg) scale(1)";
}) 

})  })  })  })  })  }) })  })  })   

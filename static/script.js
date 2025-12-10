let mymodal=document.getElementById("myModal")
let openmodal=document.getElementById("openModal")
let closemodal=document.getElementById("closeModal")

openmodal.addEventListener("click", function(){
    mymodal.style.display="block"
})

closemodal.addEventListener("click", function(){
    mymodal.style.display="none"
})


let imgTag = document.querySelector("img")
let btnTag = document.querySelector("button")

bulbStatus = false
btnTag.addEventListener("click", ()=>{
    bulbStatus = !bulbStatus
    if (bulbStatus){
        imgTag.src = "bulb_on.jpg"
    }else{
        imgTag.src = "./bulb_off.png"

    }
    
})
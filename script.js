
let h1 = document.querySelector("h1")

// console.dir(window)


window.addEventListener("keydown" , function(dets){
    h1.textContent = dets.key
    if(dets.key === " "){
        h1.textContent = "SPC"
    }
    else{
        h1.textContent = dets.key
    }
    console.log(dets.key)
})































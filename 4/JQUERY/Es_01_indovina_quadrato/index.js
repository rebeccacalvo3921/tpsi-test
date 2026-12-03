"use strict"

let quadratoSegreto = null;

/*
let button = $("#btnStart")
console.log(button)
button = $("button")
console.log(button)
button = $(btnStart)
console.log(button)
*/

const boxes = $(".box") 
const msgBox = $("#messaggio")


$("#btnStart").on("click", function(){
    let index = random(0, boxes.length )
    // puntatore JS all'oggetto .box generato casualmente
    quadratoSegreto = boxes[index]
    msgBox.text("Indovina il quadrato giusto")
})


boxes.on("click", function(){
	console.log("clicked")
    if(!quadratoSegreto){
         msgBox.text("Prima devi premere il pulsante GIOCA")
         return;
    }
    
    // matches non accetta oggetti
	if(this == quadratoSegreto){
	// if ($(this).is(quadratoSegreto))
       msgBox.text("Bravo hai indovinato")
       $(this).css("border-color", "green").text("✅")
    }
    else{
        msgBox.text("Sbagliato, Riprova")
        $(this).css("border-color", "red").text("❌")        
    }
	$(this).off("click")

    
})



function random(min, max){
    return Math.floor((max-min) * Math.random()) + min;
}
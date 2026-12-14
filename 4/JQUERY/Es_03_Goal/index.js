"use strict"

let calciatore = $("#calciatore");
let palla = $("#palla");

let btnEntra=$("#btnEntra")
let btnEsci = $("#btnEsci")
let btnVisualizzaPalla = $("#btnVisualizzaPalla")
let btnNascondiPalla = $("#btnNascondiPalla")
let btnTira = $("#btnTira")
let btnRosso = $("#btnRosso")
let btnBianco = $("#btnBianco")

calciatore.hide()
palla.hide()
btnEsci.hide()
btnNascondiPalla.hide()
btnTira.hide()
   
btnEntra.on("click", () => {
    btnEntra.hide()
    calciatore.show(2000, () => {
        btnEsci.show()
        checkTira()
    })
})

btnEsci.on("click", () => {
    btnEsci.hide()
    calciatore.hide(2000, () => {
        btnEntra.show()
        checkTira()
    })
    btnTira.hide()
})

btnVisualizzaPalla.on("click", () => {
    btnVisualizzaPalla.hide()
    const pos = {"left": "", "top":"", "width": "", "height":""}
    palla.css(pos)
    palla.fadeIn(2000, () => {
        btnNascondiPalla.show()
        checkTira()
    })
})

btnNascondiPalla.on("click", () => {
    btnNascondiPalla.hide()
    palla.fadeOut(2000, () =>{
        btnVisualizzaPalla.show()
        checkTira()
    })
    btnTira.hide()
})

function checkTira(){
    if(calciatore.css("display") != "none" && palla.css("display") != "none")
        btnTira.show()
    else
        btnTira.hide()
}

btnRosso.on("click", () => {
    palla.prop("src", "./img/pallaRossa.jpg")
})

btnBianco.on("click", () => palla.prop("src", "./img/palla.jpg"))

btnTira.on("click", function () {
   $(this).hide()
   const pos = {"left": "1025px", "top":"300px", "width": "50px","height":"50px"}
   palla.animate(pos, 1500, function(){
    alert("goal!")
   })
})


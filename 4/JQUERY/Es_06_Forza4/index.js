"use strict";

const RIGHE = 6;
const COLONNE = 7;
const GIALLO = "#FF0"
const ROSSO = "#F00"
let turno = GIALLO;


const header = $("#header");
const wrapper = $("#wrapper");

creaHeader()
creaLayout()

function creaHeader() {
    for (let i = 0; i < COLONNE; i++) {
        let div = $("<div>")
        div.addClass("pedina").appendTo(header).prop("id", `div-${i}`).on("mouseover", function () {
            $(this).css("backgroundColor", turno)
        }).on("mouseout", function () { $(this).css("backgroundColor", "") }).on("click", discesa)
    }
}

function creaLayout() {
    for (let i = 0; i < RIGHE; i++) {
        for (let j = 0; j < COLONNE; j++) {
            $("<div>").addClass("pedina").prop("id", `div-${i}-${j}`).appendTo(wrapper)
        }
    }
}

function discesa() {
    const colonna = this.id.split("-")[1]
    let riga
    for (riga = 0; riga < RIGHE; riga++) {
        const div = $(`#div-${riga}-${colonna}`)
        if (div.prop("occupato")) {
            break;
        }

    }
    //riga rappresenta la posizione della prima cella occupata
    if (riga == 0) {
        alert("mossa non valida")
        return;
    }
    riga-- //vado sull'ultima cella libera
    const posIniziale = {
        "top": 5,
        "left": (colonna * 60) + 5,
        "position": "absolute",
        "backgroundColor": turno
    }
    const posFinale = {
        "top": (60 * riga) + 5
        //"left" : (colonna*60) + 5
    }
    cambiaturno()
    $(this).css("backgroundColor", turno)
    header.children().off("click")

    $("<div>").addClass("pedina").css(posIniziale).appendTo(wrapper).animate(posFinale, riga * 200, function () {
        $(`#div-${riga}-${colonna}`).prop("occupato", true)
        if(controllaVincita()){
            alert("bravo hai vinto")
        }else{
            header.children().on("click", discesa)
        }
    })
}

function cambiaturno() {
    if (turno == GIALLO) {
        turno = ROSSO
    } else {
        turno = GIALLO
    }
}


function controllaVincita(){
    return false;
}
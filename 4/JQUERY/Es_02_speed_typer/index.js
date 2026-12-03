"use strict"

const words = [
	"computer", "javascript", "scuola", "programmare", "coding", "veloce",
	"studio", "html", "bootstrap", "jquery", "sviluppo", "tecnologia",
	"gioco", "digitare", "mouse", "tastiera", "logica", "funzione",
	"schermo", "processore", "database", "internet", "algoritmo", "matrice",
	"variabile", "condizione", "ciclo", "evento", "risorsa", "memoria",
	"connessione", "password", "cloud", "server", "debug", "sintassi"
];

let indovinate = new Set();

let punteggio;
let tempo;
let timer;

let startBtn = $("#startBtn")
let typingInput = $("#typingInput")
let wordDisplay = $("#wordDisplay")
let score = $("#score")


startBtn.on("click", function () {
	$(this).prop("disabled", true)
	typingInput.prop("disabled", false)
	typingInput.focus()
	GeneraParola()
	tempo = 30
	punteggio = 0
	score.text("Punteggio...")
	timer = setInterval(() => {
		tempo--
		$("#time").text(tempo)
		if (tempo == 0)
			GameOver()
	}, 1000);
})


function GameOver() {
	clearInterval(timer)
	startBtn.prop("disabled", false)
	typingInput.prop("disabled", true)
	wordDisplay.text("")
	typingInput.val("")
	alert("Tempo scaduto, il tuo punteggio e' " + punteggio)
}


typingInput.on("input", function () {
	let currentWord = wordDisplay.text()
	let typedWord = typingInput.val()
	if (currentWord.startsWith(typedWord)) {
		typingInput.addClass("correct").removeClass("wrong")
		if (currentWord === typedWord) {
			punteggio++
			score.text("Punteggio = " + punteggio)
			typingInput.val("")
			typingInput.removeClass("wrong correct")
			indovinate.currentWord
			GeneraParola()
		}
	} else {
		typingInput.addClass("wrong").removeClass("correct")
	}
})


function GeneraParola() {
	let parola
	do {
		parola = words[random(0, words.length)]
	} while (indovinate.has(parola))
	indovinate.add(parola)
	wordDisplay.text(parola)
}


function random(min, max) {
	return Math.floor((max - min) * Math.random()) + min;
}


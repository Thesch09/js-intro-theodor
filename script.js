console.log("Script i egen fil funker");

let button = document.querySelector("#theSmacker");
let buttonUnsmack = document.querySelector("#theUnSmacker");
let output = document.querySelector("#output");

let smackStack = 0;

button.addEventListener("click", function () {
    smackStack = smackStack + 1
    console.log("Knappen er SMACKED ", smackStack, " totalt")
    output.textContent = "Antall klikk: " + smackStack;
})
buttonUnsmack.addEventListener("click", function () {
    smackStack = 0
    console.log("Smacks reset")
    output.textContent = "Resettet Klikks";
})

// Fargeknapp
let colouresTheButton = document.querySelector("#colouresTheButton");
let tilbakeFarge = document.querySelector("#tilbakeFarge");

function getRandColor(){
    let red = Math.floor(Math.random()*256);
    let green = Math.floor(Math.random()*256);
    let blue = Math.floor(Math.random()*256);

    console.log("rgb(" + red + "," + green + "," + blue + ")")
    return "rgb(" + red + "," + green + "," + blue + ")";
}



colouresTheButton.addEventListener("click", function () {
    document.body.style.backgroundColor = getRandColor();
    rainbow = 0
})

tilbakeFarge.addEventListener("click", function () {
    document.body.style.backgroundColor = "rgb(104, 0, 92)";
    rainbow = 0
})

// JIM
let nameInput = document.querySelector("#nameInput");
let greetButton = document.querySelector("#greetButton");
let outputName = document.querySelector("#outputName");

greetButton.addEventListener("click", function () {
    let name = nameInput.value;

    if (name === "") {
        outputName.textContent = "Du må skrive inn et navn"
    } else {
        outputName.textContent = "Hei " + name + "!"
    }
});

// Poeng
let pointAdd = document.querySelector("#addPoint");
let resetScore = document.querySelector("#resetScore");
let scoreDisplay = document.querySelector("#scoreDisplay");

let score = 0;

function updateScore() {
    scoreDisplay.textContent = "Poeng: " + score;
}


pointAdd.addEventListener("click", function() {
    score = score + 1;
    updateScore();
})
resetScore.addEventListener("click", function() {
    score = 0;
    updateScore()
})

// Spilliste

let games = ["Hollow Knight: Silksong", "Cult of the Lamb", "Balatro", "Zexion", "Bloons TD 6", "Terraria", "Pizza Tower", "Timberborn", "Stardew Valley", "Deltarune", "Undertale", "Dave the Diver", "Persona 5 Royal", "Celeste", "Hollow Knight", "Minecraft", "Hungry Knight"]
let gameList = document.querySelector("#gameList");
let showGamers = document.querySelector("#showGamers");
let hideGamers = document.querySelector("#hideGamers");

showGamers.addEventListener("click", function() {

    gameList.innerHTML = "";

    for (let i = 0; i < games.length; i++) {
        let li = document.createElement("li")
        li.textContent = games[i];
        gameList.appendChild(li)
    }
})
hideGamers.addEventListener("click", function() {
    gameList.innerHTML = "";
})

// Dark mode
let dModeButton = document.querySelector("#dModeButton")

dModeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode")
})

// Jevil

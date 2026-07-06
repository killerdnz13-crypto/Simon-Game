// Variáveis Globais
let start = false;
let level = 0;
let gamePattern = [];
let userClickedPattern = [];
const buttonColours = ["red", "blue", "green", "yellow"];

// Funções do Jogo
function nextSequence() {
  let randomNumber = Math.floor(Math.random() * 4);
  let randomChosenColour = buttonColours[randomNumber];
  gamePattern.push(randomChosenColour);

  somWin(randomChosenColour);

  level++;

  $("h1").text("Level " + level);

  $("#" + randomChosenColour)
    .fadeIn(100)
    .fadeOut(100)
    .fadeIn(100);

  console.log("Game:", gamePattern);
  console.log("User:", userClickedPattern);
}

function compar() {
  // Descobre qual foi o último índice clicado
  let indiceAtual = userClickedPattern.length - 1;

  // Compara somente esse índice
  if (gamePattern[indiceAtual] === userClickedPattern[indiceAtual]) {
    // Se acertou TODA a sequência...
    if (gamePattern.length === userClickedPattern.length) {
      setTimeout(function () {
        userClickedPattern = [];
        nextSequence();
      }, 1000);
    }
  } else {
    $("h1").text("Game Over");
    somWrong();
    resetGame();
  }
}

function resetGame() {
  start = false;
  level = 0;
  gamePattern = [];
  userClickedPattern = [];
  $("h1").text("Press A Key to Start");
}

// Funções de Áudio
function somWin(userChosenColour) {
  const som = new Audio("./sounds/" + userChosenColour + ".mp3");
  som.play();
  console.log(userChosenColour);
}

function somWrong() {
  const som = new Audio("./sounds/wrong.mp3");
  som.play();
}
// Função de Animação
function animatePress(currentColour) {
  $("#" + currentColour).addClass("pressed");
  setTimeout(function () {
    $("#" + currentColour).removeClass("pressed");
  }, 100);
}

// Eventos

$(document).on("keydown", escutarPrimeiraTecla);

function escutarPrimeiraTecla() {
  if (!start) {
    start = true;
    nextSequence();
  }
}

$(".btn").on("click", function () {
  let userChosenColour = $(this).attr("id");
  userClickedPattern.push(userChosenColour);

  compar();
  somWin(userChosenColour);

  animatePress(userChosenColour);

  console.log(userClickedPattern);
});

import "./css/style.css";
import { setupGame, showEndPopup } from "./game.js";

const welcomeScreen = document.querySelector(".welcome-screen");
const popup = document.querySelector(".popup");
const popupMsg = document.getElementById("popup-msg");
const countdownEl = document.getElementById("countdown");
const gameContainer = document.querySelector(".game-container");
const playerDisplay = document.getElementById("player-display");
const continueBtn = document.getElementById("continue-btn");

const board = document.querySelector(".game-board");
const movesElement = document.getElementById("moves");
const timerElement = document.getElementById("timer");
const restartBtn = document.getElementById("restart");

const endPopup = document.querySelector(".end-popup");
const playAgainBtn = document.getElementById("play-again");
const newGameBtn = document.getElementById("new-game");

let playerName = "";
let timer;
let timeLeft = 40;

// Continue button → Start countdown
continueBtn.addEventListener("click", () => {
  const input = document.getElementById("player-name");
  if (!input.value.trim()) {
    alert("Please enter your name!");
    return;
  }
  playerName = input.value.trim();
  popupMsg.textContent = `Hi ${playerName}, are you ready?`;
  countdownEl.textContent = 3;

  welcomeScreen.style.display = "none";
  popup.style.display = "flex";

  let count = 3;
  const countdown = setInterval(() => {
    count--;
    countdownEl.textContent = count;
    if (count === 0) {
      clearInterval(countdown);
      popup.style.display = "none";
      startGame();
    }
  }, 1000);
});

// Start game setup
function startGame() {
  gameContainer.style.display = "flex";
  playerDisplay.textContent = `Player: ${playerName}`;
  setupGame(board, movesElement, endGame);

  // Reset timer
  timeLeft = 40;
  timerElement.textContent = "00:40";
  clearInterval(timer);
  timer = setInterval(() => {
    timeLeft--;
    const minutes = String(Math.floor(timeLeft / 40)).padStart(2, "0");
    const seconds = String(timeLeft % 40).padStart(2, "0");
    timerElement.textContent = `${minutes}:${seconds}`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      endGame(false);
    }
  }, 1000);
}

// End game logic
function endGame(won) {
  clearInterval(timer);
  const timeUsed = 40 - timeLeft;
  const timeStr = `${String(Math.floor(timeUsed / 40)).padStart(2, "0")}:${String(timeUsed % 40).padStart(2, "0")}`;
  const moves = parseInt(movesElement.textContent.replace("Moves: ", ""), 10);
  showEndPopup(playerName, won, moves, timeStr);
}

// Restart button
restartBtn.addEventListener("click", startGame);

// Play again button
playAgainBtn.addEventListener("click", () => {
  endPopup.style.display = "none";
  startGame();
});

// New game button
newGameBtn.addEventListener("click", () => {
  endPopup.style.display = "none";
  gameContainer.style.display = "none";
  welcomeScreen.style.display = "flex";
});
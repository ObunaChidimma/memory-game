let emojis = ["🍎", "🍌", "🍒", "🍇", "🍉", "🍓", "🍑", "🍍"];
let cards = [];
let flippedCards = [];
let matched = 0;
let moves = 0;
let endGameCallback;

export function setupGame(boardElement, movesElement, onEndGame) {
  matched = 0;
  moves = 0;
  endGameCallback = onEndGame;
  movesElement.textContent = `Moves: ${moves}`;

  // Duplicate + shuffle
  cards = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
  boardElement.innerHTML = "";

  cards.forEach((emoji, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.index = index;
    card.dataset.emoji = emoji;
    card.addEventListener("click", () => flipCard(card, movesElement));
    boardElement.appendChild(card);
  });
}

function flipCard(card, movesElement) {
  if (flippedCards.length === 2 || card.classList.contains("flipped")) return;

  card.textContent = card.dataset.emoji;
  card.classList.add("flipped");
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    moves++;
    movesElement.textContent = `Moves: ${moves}`;
    setTimeout(checkMatch, 800);
  }
}

function checkMatch() {
  const [first, second] = flippedCards;

  if (first.dataset.emoji === second.dataset.emoji) {
    matched += 2;
    if (matched === cards.length) {
      endGameCallback(true);
    }
  } else {
    first.textContent = "";
    second.textContent = "";
    first.classList.remove("flipped");
    second.classList.remove("flipped");
  }
  flippedCards = [];
}

export function showEndPopup(playerName, won, moves, time) {
  const endPopup = document.querySelector(".end-popup");
  const endMsg = document.querySelector(".end-msg");

  if (won) {
    endMsg.innerHTML = `${playerName}, you won in ${moves} moves! 🎉<br>Time: ${time}`;
    launchConfetti();
  } else {
    endMsg.innerHTML = `😡 Oh no, ${playerName}!<br>
      You ran out of time.<br>
      Be faster next time! ⏳`;
  }

  endPopup.style.display = "flex";
}

// 🎉 Confetti effect
function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const confettiPieces = Array.from({ length: 200 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    r: Math.random() * 6 + 4,
    d: Math.random() * 0.5 + 0.5,
    color: `hsl(${Math.random() * 360}, 100%, 50%)`,
    tilt: Math.random() * 10 - 10
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiPieces.forEach(p => {
      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.ellipse(p.x, p.y, p.r, p.r / 2, p.tilt, 0, 2 * Math.PI);
      ctx.fill();
    });
    update();
  }

  function update() {
    confettiPieces.forEach(p => {
      p.y += p.d * 5;
      p.x += Math.sin(p.y * 0.01);
      if (p.y > canvas.height) {
        p.y = -10;
        p.x = Math.random() * canvas.width;
      }
    });
  }

  let duration = 3000;
  let start = Date.now();

  (function animate() {
    draw();
    if (Date.now() - start < duration) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  })();
}
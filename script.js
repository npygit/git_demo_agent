const gameBoard = document.getElementById('game-board');
const movesElement = document.getElementById('moves');
const timeElement = document.getElementById('time');
const restartBtn = document.getElementById('restart-btn');

let cards = [];
let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let moves = 0;
let time = 0;
let timerInterval;
let gameStarted = false;

// Card data (emojis for now, can be replaced with images)
const cardItems = [
    '🍕', '🚀', '🐱', '🌵', 
    '🎸', '🍦', '💎', '🦄'
];

function initGame() {
    // Reset state
    hasFlippedCard = false;
    lockBoard = false;
    firstCard = null;
    secondCard = null;
    moves = 0;
    time = 0;
    gameStarted = false;
    
    movesElement.textContent = moves;
    timeElement.textContent = '00:00';
    clearInterval(timerInterval);
    
    // Create deck
    const deck = [...cardItems, ...cardItems];
    shuffle(deck);
    
    // Clear board
    gameBoard.innerHTML = '';
    
    // Generate cards
    deck.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.value = item;
        
        const frontFace = document.createElement('div');
        frontFace.classList.add('card-face', 'card-front');
        
        const backFace = document.createElement('div');
        backFace.classList.add('card-face', 'card-back');
        backFace.textContent = item;
        
        card.appendChild(frontFace);
        card.appendChild(backFace);
        
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    });
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function startTimer() {
    if (gameStarted) return;
    gameStarted = true;
    timerInterval = setInterval(() => {
        time++;
        const minutes = Math.floor(time / 60).toString().padStart(2, '0');
        const seconds = (time % 60).toString().padStart(2, '0');
        timeElement.textContent = `${minutes}:${seconds}`;
    }, 1000);
}

function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;

    if (!gameStarted) startTimer();

    this.classList.add('flipped');

    if (!hasFlippedCard) {
        hasFlippedCard = true;
        firstCard = this;
        return;
    }

    secondCard = this;
    incrementMoves();
    checkForMatch();
}

function checkForMatch() {
    let isMatch = firstCard.dataset.value === secondCard.dataset.value;

    isMatch ? disableCards() : unflipCards();
}

function disableCards() {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');

    resetBoard();
    
    // Check win condition
    if (document.querySelectorAll('.card.matched').length === cardItems.length * 2) {
        setTimeout(() => {
            clearInterval(timerInterval);
            alert(`You won in ${moves} moves and ${timeElement.textContent}!`);
        }, 500);
    }
}

function unflipCards() {
    lockBoard = true;

    setTimeout(() => {
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');

        resetBoard();
    }, 1000);
}

function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

function incrementMoves() {
    moves++;
    movesElement.textContent = moves;
}

restartBtn.addEventListener('click', initGame);

// Start the game on load
initGame();

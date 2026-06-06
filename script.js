// Game State Variables
let playerScore = 0;
let computerScore = 0;

// Core Choice Mappings
const choices = ['rock', 'paper', 'scissors'];
const emojiMap = {
    rock: '✊',
    paper: '✋',
    scissors: '✌️'
};

// DOM Element Selectors
const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');
const matchupTextEl = document.getElementById('matchup-text');
const statusTextEl = document.getElementById('status-text');
const choiceButtons = document.querySelectorAll('.choice-btn');
const resetBtn = document.getElementById('reset-btn');

// Main Game Logic Loop
function playRound(playerChoice) {
    // Generate computer move
    const randomIdx = Math.floor(Math.random() * 3);
    const computerChoice = choices[randomIdx];

    // Render matching items text
    matchupTextEl.innerHTML = `You chose <span>${emojiMap[playerChoice]}</span> vs Computer's <span>${emojiMap[computerChoice]}</span>`;

    // Clear previous outcome visual classes
    statusTextEl.className = 'status-message';

    // Process rules conditions
    if (playerChoice === computerChoice) {
        statusTextEl.textContent = "It's a draw!";
        statusTextEl.classList.add('draw');
    } else if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        playerScore++;
        playerScoreEl.textContent = playerScore;
        statusTextEl.textContent = `You Win! ${capitalize(playerChoice)} beats ${capitalize(computerChoice)}.`;
        statusTextEl.classList.add('win');
    } else {
        computerScore++;
        computerScoreEl.textContent = computerScore;
        statusTextEl.textContent = `You Lose! ${capitalize(computerChoice)} beats ${capitalize(playerChoice)}.`;
        statusTextEl.classList.add('lose');
    }
}

// Utility: Capitalize the first letter of strings
function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

// Setup Interactive Click Listeners
choiceButtons.forEach(button => {
    button.addEventListener('click', () => {
        const selectedMove = button.getAttribute('data-choice');
        playRound(selectedMove);
    });
});

// Reset Board Handler
resetBtn.addEventListener('click', () => {
    playerScore = 0;
    computerScore = 0;
    playerScoreEl.textContent = '0';
    computerScoreEl.textContent = '0';
    matchupTextEl.textContent = 'Waiting for your first move...';
    statusTextEl.textContent = '';
    statusTextEl.className = 'status-message';
});

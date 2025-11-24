const mario = document.getElementById('mario');
const pipe = document.getElementById('pipe');
const scoreDisplay = document.getElementById('score');
let score = 0;
let isGameOver = false;

// Faz o Mario pular
document.addEventListener('keydown', () => {
    if (!mario.classList.contains('jump')) {
        mario.classList.add('jump');
        setTimeout(() => mario.classList.remove('jump'), 500);
    }
});

// Loop do jogo
const loop = setInterval(() => {
    const pipePosition = pipe.offsetLeft;
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

    // Verifica colisão
    if (pipePosition > 0 && pipePosition < 60 && marioPosition < 60) {
        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;

        mario.style.animation = 'none';
        mario.style.bottom = `${marioPosition}px`;

        mario.src = 'https://i.imgur.com/TvMXkE0.png'; // Mario Game Over
        isGameOver = true;
        alert(`Game Over! Pontuação final: ${score}`);
        clearInterval(loop);
    }

    // Conta pontos
    if (!isGameOver && pipePosition < 10 && pipePosition > 0) {
        score++;
        scoreDisplay.textContent = score;
    }
}, 10);

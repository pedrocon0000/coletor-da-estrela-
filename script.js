// Variáveis globais
let score = 0;
let player;
let gameContainer;
let gameInterval;
let stars = [];
const playerSpeed = 20; // pixels por movimento

// Inicializa o jogo
window.onload = function() {
    player = document.getElementById('player');
    gameContainer = document.getElementById('game-container');
    
    // Configura controles
    setupControls();

    // Inicia o loop do jogo
    gameInterval = setInterval(gameLoop, 50); // 20 FPS

    // Cria estrelas a cada 1.5 segundos
    setInterval(createStar, 1500);
};

function setupControls() {
    document.addEventListener('keydown', function(e) {
        const playerRect = player.getBoundingClientRect();
        const containerWidth = gameContainer.clientWidth;

        switch(e.key) {
            case 'ArrowLeft':
                if (playerRect.left > 0) {
                    player.style.left = (playerRect.left - playerSpeed) + 'px';
                }
                break;
            case 'ArrowRight':
                if (playerRect.right < containerWidth) {
                    player.style.left = (playerRect.left + playerSpeed) + 'px';
                }
                break;
        }
    });
}

function createStar() {
    const star = document.createElement('div');
    star.classList.add('star');
    
    // Posição horizontal aleatória
    const randomX = Math.random() * (window.innerWidth - 30);
    star.style.left = randomX + 'px';
    
    gameContainer.appendChild(star);
    stars.push(star);
}

function gameLoop() {
    // Verifica colisões
    const playerRect = player.getBoundingClientRect();

    for (let i = stars.length - 1; i >= 0; i--) {
        const star = stars[i];
        const starRect = star.getBoundingClientRect();

        // Verifica se a estrela saiu da tela (remove)
        if (starRect.top > window.innerHeight) {
            star.remove();
            stars.splice(i, 1);
            continue;
        }

        // Verifica colisão com o jogador
        if (
            playerRect.left < starRect.right &&
            playerRect.right > starRect.left &&
            playerRect.top < starRect.bottom &&
            playerRect.bottom > starRect.top
        ) {
            // Coletou a estrela!
            star.remove();
            stars.splice(i, 1);
            score++;
            document.getElementById('score').innerText = `Pontos: ${score}`;
        }
    }
}


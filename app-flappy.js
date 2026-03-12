const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const restartBtn = document.getElementById('restart-btn');

let gameStarted = false;
let gameOver = false;
let score = 0;
let animationId;

let bird = {
    x: 50,
    y: canvas.height / 2,
    radius: 12,
    velocity: 0,
    gravity: 0.6,
    jumpForce: -10
};

let pipes = [];
let pipeWidth = 60;
let pipeGap = 160;
let pipeSpeed = 3;
let frameCounter = 0;

function drawBird() {
    ctx.beginPath();
    ctx.arc(bird.x, bird.y, bird.radius, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff'; 
    ctx.fill();
    ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
    ctx.shadowBlur = 15;
    ctx.closePath();
    ctx.shadowBlur = 0; 
}

function drawPipes() {
    ctx.fillStyle = 'rgb(61, 106, 255)'; 
    ctx.shadowColor = 'rgba(61, 106, 255, 0.6)';
    ctx.shadowBlur = 20;

    pipes.forEach(pipe => {
        ctx.fillRect(pipe.x, 0, pipeWidth, pipe.topHeight);
        ctx.fillRect(pipe.x, pipe.topHeight + pipeGap, pipeWidth, canvas.height - (pipe.topHeight + pipeGap));
    });
    
    ctx.shadowBlur = 0; 
}

function drawScore() {
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 40px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(score, canvas.width / 2, 60);
}

function drawGameOver() {
    ctx.fillStyle = 'rgba(0,0,0,0.7)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#ff3d3d';
    ctx.font = '700 40px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2 - 20);

    ctx.fillStyle = '#ffffff';
    ctx.font = '600 20px Inter, sans-serif';
    ctx.fillText(`Final Score: ${score}`, canvas.width / 2, canvas.height / 2 + 30);
}

function updateBird() {
    if (!gameStarted) return;
    bird.velocity += bird.gravity;
    bird.y += bird.velocity;

    if (bird.y + bird.radius >= canvas.height) {
        bird.y = canvas.height - bird.radius;
        endGame();
    }
    if (bird.y - bird.radius <= 0) {
        bird.y = bird.radius;
        bird.velocity = 0;
    }
}

function updatePipes() {
    if (!gameStarted) return;
    
    if (frameCounter % 100 === 0) {
        let minHeight = 50;
        let maxHeight = canvas.height - pipeGap - 50;
        let topHeight = Math.floor(Math.random() * (maxHeight - minHeight + 1)) + minHeight;
        
        pipes.push({
            x: canvas.width,
            topHeight: topHeight,
            passed: false
        });
    }

    pipes.forEach((pipe, index) => {
        pipe.x -= pipeSpeed;

        if (!pipe.passed && bird.x > pipe.x + pipeWidth) {
            score++;
            pipe.passed = true;
        }

        if (pipe.x + pipeWidth < 0) {
            pipes.splice(index, 1);
        }
        
        checkCollision(pipe);
    });
    
    frameCounter++;
}

function checkCollision(pipe) {
    if (
        (bird.x + bird.radius > pipe.x && bird.x - bird.radius < pipe.x + pipeWidth) &&
        (bird.y - bird.radius < pipe.topHeight || bird.y + bird.radius > pipe.topHeight + pipeGap)
    ) {
        endGame();
    }
}

function jump() {
    if (gameOver) return;
    if (!gameStarted) {
        gameStarted = true;
    }
    bird.velocity = bird.jumpForce;
}

function endGame() {
    gameOver = true;
    gameStarted = false;
    cancelAnimationFrame(animationId);
    drawGameOver();
    restartBtn.style.display = 'block';
}

function resetGame() {
    score = 0;
    gameOver = false;
    gameStarted = false;
    bird.y = canvas.height / 2;
    bird.velocity = 0;
    pipes = [];
    frameCounter = 0;
    restartBtn.style.display = 'none';
    gameLoop();
}

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    updatePipes();
    updateBird();
    
    drawPipes();
    drawBird();
    drawScore();
    
    if (!gameOver) {
        animationId = requestAnimationFrame(gameLoop);
    }
}

canvas.addEventListener('mousedown', jump);
window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault(); 
        jump();
    }
});
restartBtn.addEventListener('click', resetGame);

resetGame();
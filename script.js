// ======= CONFIG INICIAL =======
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let score = 0;

// ======= PERSONAGEM (desenhado SEM imagem) =======
const girl = {
    x: 100,
    y: 350,
    width: 40,
    height: 60,
    speedY: 0,
    gravity: 0.8,
    jumpForce: -12,
    onGround: true
};

// ======= TECLAS =======
let keys = {};

document.addEventListener("keydown", (e) => {
    keys[e.key] = true;
});

document.addEventListener("keyup", (e) => {
    keys[e.key] = false;
});

// ======= RESET =======
function resetGame() {
    girl.x = 100;
    girl.y = 350;
    girl.speedY = 0;
    score = 0;
    document.getElementById("score").innerText = "Pontuação: " + score;
}


// ======= DESENHAR A MENINA (SEM IMAGEM) =======
function drawGirl() {
    // Corpo
    ctx.fillStyle = "#ff9ecb";
    ctx.fillRect(girl.x, girl.y, girl.width, girl.height);

    // Cabeça
    ctx.beginPath();
    ctx.arc(girl.x + 20, girl.y - 10, 20, 0, Math.PI * 2);
    ctx.fillStyle = "#f7d3b8";
    ctx.fill();

    // Bola
    ctx.beginPath();
    ctx.arc(girl.x + 50, girl.y + 50, 15, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();
}


// ======= ATUALIZAÇÃO DO JOGO =======
function update() {

    // Movimento → →
    if (keys["ArrowRight"]) girl.x += 5;
    if (keys["ArrowLeft"]) girl.x -= 5;

    // Pulo ↑
    if (keys["ArrowUp"] && girl.onGround) {
        girl.speedY = girl.jumpForce;
        girl.onGround = false;
    }

    // Gravidade
    girl.y += girl.speedY;
    girl.speedY += girl.gravity;

    // Chão
    if (girl.y + girl.height >= canvas.height - 60) {
        girl.y = canvas.height - 60 - girl.height;
        girl.speedY = 0;
        girl.onGround = true;
    }

    score++;
    document.getElementById("score").innerText = "Pontuação: " + score;
}


// ======= LOOP PRINCIPAL =======
function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    update();
    drawGirl();

    requestAnimationFrame(gameLoop);
}

gameLoop();

let holes = [];
let score = 0;
let moleIndex;
let gameState = "start";

let timeLeft = 30;
let moleTimer;
let gameTimer;

function setup() {
    createCanvas(800, 600);

    holes = [
        {x: 200, y: 150},
        {x: 400, y: 150},
        {x: 600, y: 150},
        {x: 200, y: 450},
        {x: 400, y: 450},
        {x: 600, y: 450}
    ];

    moleIndex = floor(random(holes.length));
}

function draw() {

    if (gameState === "start") {
        startScreen();
    }
    else if (gameState === "playing") {
        playGame();
    }
    else if (gameState === "gameOver") {
        gameOverScreen();
    }

}

function startScreen() {

    background(220);

    textAlign(CENTER, CENTER);

    textSize(32);
    text("Whack-a-'Mole' looking thing", width / 2, height / 2 - 50);

    textSize(24);
    text("Press SPACE to Start playing", width / 2, height / 2 + 20);

}

function playGame() {

    background(220);

    textAlign(LEFT, TOP);
    textSize(24);

    text("Score: " + score, 10, 10);
    text("Time: " + timeLeft, 10, 40);

    // Draw holes
    for (let i = 0; i < holes.length; i++) {
        fill(139, 69, 19);
        ellipse(holes[i].x, holes[i].y, 100, 50);
    }

    // Draw mole
    let mole = holes[moleIndex];

    fill(144);
    ellipse(mole.x, mole.y, 100, 50);
    fill(0);
    ellipse(mole.x, mole.y - 20, 30, 30);
    ellipse(mole.x - 15, mole.y - 25, 10, 10);
    ellipse(mole.x + 15, mole.y - 25, 10, 10);

}

function gameOverScreen() {
    background(220);
    textAlign(CENTER, CENTER);
    textSize(32);
    text("Game Over", width / 2, height / 2 - 50);
    textSize(24);
    text("Final Score: " + score, width / 2, height / 2);
    text("Press R to Restart", width / 2, height / 2 + 50);

}

function mousePressed() {

    if (gameState !== "playing") {
        return;
    }
    let mole = holes[moleIndex];
    let d = dist(
        mouseX,
        mouseY,
        mole.x,
        mole.y - 20
    );

    if (d < 30) {
        score++;
        moveMole();
    }
}

function moveMole() {

    let newIndex;
    do {
        newIndex = floor(random(holes.length));
    }
    while (newIndex === moleIndex);
    moleIndex = newIndex;
}

function keyPressed() {

    if (gameState === "start" && key === ' ') {
        startGame();
    }
    if (
        gameState === "gameOver" &&
        (key === 'r' || key === 'R')
    ) {
        restartGame();
    }
}

function startGame() {
    score = 0;
    timeLeft = 30;
    gameState = "playing";
    moveMole();
    moleTimer = setInterval(moveMole, 1000);
    gameTimer = setInterval(() => {

        timeLeft--;

        if (timeLeft <= 0) {

            clearInterval(moleTimer);
            clearInterval(gameTimer);

            gameState = "gameOver";
        }

    }, 1000);

}

function restartGame() {
    startGame();
}
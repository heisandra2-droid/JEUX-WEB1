const container = document.getElementById('game-container');

const player = document.getElementById('player');

const scoreUI = document.getElementById('score-ui');

const lvlTag = document.getElementById('lvl-tag');

let pX = 180;

let score = 0;

let level = 1;

let speed = 5;

let spawnRate = 1000;

let gameActive = true;

let paused = false;



document.addEventListener('keydown', (e) => {

    if (!gameActive) return;

    
    if (e.key === "p" || e.key === "P") {

        paused = !paused;

        if(paused){

            lvlTag.innerText = "PAUSE";
        }

        else{

            lvlTag.innerText = "LEVEL " + level;
        }

        return;
    }


    if(paused) return;


    if (e.key === "ArrowLeft" && pX > 0){

        pX -= 40;
    }

    if (e.key === "ArrowRight" && pX < 360){

        pX += 40;
    }

    player.style.left = pX + 'px';
});



function updateLevel(){

    if(score >= 15 && level === 1){

        level = 2;

        speed = 6;

        spawnRate = 800;

        applyStyle("#ff0", "LEVEL 2 : SPEED UP");
    }

    else if(score >= 35 && level === 2){

        level = 3;

        speed = 8;

        spawnRate = 650;

        applyStyle("#f00", "LEVEL 3 : HELL MODE");
    }
}



function applyStyle(color, text){

    document.body.classList.add('level-up');

    setTimeout(() => {

        document.body.classList.remove('level-up');

    }, 500);

    container.style.borderColor = color;

    container.style.boxShadow = `0 0 50px ${color}`;

    lvlTag.innerText = text;

    lvlTag.style.color = color;

    scoreUI.style.color = color;
}



function spawnEnemy(){

    if(!gameActive) return;

    const enemy = document.createElement('div');

    enemy.className = 'enemy';



    if(level === 3){

        enemy.style.width = "80px";
    }

    enemy.style.backgroundColor =
        container.style.borderColor || "#0ff";

    enemy.style.boxShadow =
        `0 0 15px ${enemy.style.backgroundColor}`;

    let enemyWidth = parseInt(enemy.style.width || 40);

    enemy.style.left =
        (Math.floor(Math.random() * (400 / enemyWidth)) * enemyWidth) + 'px';

    enemy.style.top = '-50px';

    container.appendChild(enemy);



    let eY = -50;

    let loop = setInterval(() => {

        if(!gameActive){

            clearInterval(loop);

            return;
        }


        if(paused) return;


        eY += speed;

        enemy.style.top = eY + 'px';



        let pR = player.getBoundingClientRect();

        let eR = enemy.getBoundingClientRect();



        if(

            pR.left < eR.right &&

            pR.right > eR.left &&

            pR.top < eR.bottom &&

            pR.bottom > eR.top

        ){

            gameActive = false;

            alert(
                "GAME OVER - LEVEL " +
                level +
                " | SCORE: " +
                score
            );

            location.reload();
        }



        if(eY > 600){

            enemy.remove();

            clearInterval(loop);

            score++;

            scoreUI.innerText = score;

            updateLevel();
        }

    }, 16);



    setTimeout(spawnEnemy, spawnRate);
}



spawnEnemy();
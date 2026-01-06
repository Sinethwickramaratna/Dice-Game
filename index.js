function cubeAction(playerNum, diceVal){
    let visibleCircles = [[7],[3,4],[3,4,7],[1,3,4,6],[1,3,4,6,7],[1,2,3,4,5,6]];

    for (i=1; i<=7; i++){
        let circleNum = i+7*(playerNum-1);
        let selectCircle = document.querySelector("#circle-"+circleNum);
        if(visibleCircles[diceVal-1].includes(i)){
            if (selectCircle.classList.contains("invisible")){
                selectCircle.classList.remove("invisible");
            }
        }else{
            selectCircle.classList.add("invisible")
        }
    }
}


function diceGame(){
    let player1Val = Math.floor(Math.random()*6)+1;
    let player2Val = Math.floor(Math.random()*6)+1;

    console.log("Player 1: "+player1Val);
    console.log("Player 2: "+player2Val);

    cubeAction(1, player1Val);
    cubeAction(2, player2Val);

    if (player1Val>player2Val){
        document.querySelector(".result").textContent = "Player 1 Wins. Player 2 Lost.";
    }else if (player1Val<player2Val){
        document.querySelector(".result").textContent = "Player 1 Lost. Player 2 Wins.";
    }else{
        document.querySelector(".result").textContent = "It is a Draw.";
    }
}

document.querySelector(".btn").addEventListener("click",diceGame);

const date = new Date();
document.querySelector(".footer").textContent = "© "+date.getFullYear()+" Sineth Wickramaratna";
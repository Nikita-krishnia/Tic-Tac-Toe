let boxes=document.querySelectorAll('.box');
let msgContainer=document.querySelector('.msg-container');
let msg=document.querySelector('#msg');
let resetbtn=document.querySelector("#resetbtn");
let newBtn=document.querySelector('#new-btn');
let turnX=true;
let count=0;

const winPossi = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];


const checkWinner=()=>{
    for(let pattern of winPossi){
        let pos1Val=boxes[pattern[0]].innerText;
        let pos2Val=boxes[pattern[1]].innerText;
        let pos3Val=boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if(pos1Val==pos2Val && pos2Val==pos3Val){
                winnerShow(pos1Val);
                return true;
            }
        }

    }
};

const winnerShow=(winner)=>{
    msg.innerText=`congratulations💃...The winner is ${winner}.`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const resetGame = () => {
  turnX = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
};


boxes.forEach((box)=> {
    box.addEventListener("click",()=>{
        if(turnX){
            box.innerText="X";
            turnX=false;
        }
        else{
            box.innerText="O";
            turnX=true;
        }
        box.disabled=true;
        count++;

         let isWinner = checkWinner();

    if (count === 9 && !isWinner) {
      gameDraw();
    }
    });
});

const gameDraw=()=>{
    msg.innerText='the game was draw';
    msgContainer.classList.remove("hide");
}

const disableBoxes = ()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}

const enableBoxes = ()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}


resetbtn.addEventListener("click",resetGame);
newBtn.addEventListener("click",resetGame);

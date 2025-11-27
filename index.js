let title = document.querySelector('.game-info');
let boxes = document.querySelectorAll('.tic-tac-toe .box');
let resetBtn = document.querySelector('.btn');

let currentPlayer;
let gameGrid;

const winPosition = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

function init() {
    currentPlayer = 'x';
    title.innerText = `Current player: ${currentPlayer}`;
    gameGrid = ["", "", "", "", "", "", "", "", ""];

    boxes.forEach((box, index) => {
        box.innerText = "";
        box.style.pointerEvents = "all";
        box.classList = `box box${index+1}`;
    });

    resetBtn.classList.remove('active');
}

init();

function clickHandler(index) {
    
    if (gameGrid[index] === "") {
        boxes[index].innerText = currentPlayer;
        gameGrid[index] = currentPlayer;
        boxes[index].style.pointerEvents = "none";

        // change turn or swap turns
        currentPlayer = currentPlayer === "x" ? "0" : "x";
        title.innerText = `Current player: ${currentPlayer}`;

        // win condition
        winChecker();
    }
}

function winChecker()
{
    let winner="";

    winPosition.forEach((position)=>{
        if((gameGrid[position[0]]!==""  || gameGrid[position[1]]!=="" || gameGrid[position[2]]!=="")&&
             (gameGrid[position[0]]==gameGrid[position[1]]) &&    (gameGrid[position[1]]==gameGrid[position[2]])
             )
       {
           if(gameGrid[position[0]]=='x')
           {
            winner='x';
           }
           else
           {
            winner='0';
           }
          boxes.forEach((box)=>{
            box.style.pointerEvents="none";
          })

           boxes[position[0]].classList.add('win');
           boxes[position[1]].classList.add('win');
           boxes[position[2]].classList.add('win');
           

       }
            //  iska mtlab winner mil gya
       if(winner!=""){
            title.innerText=`winner is ${winner}`;
            resetBtn.classList.add('active');
            return;
       }

   
          //draw ki condition 
          let count=0;
          gameGrid.forEach((el)=>{
            if(el!="")
            {
                count++;
            }
          });
          if(count==9){
            title.innerText=`game draw ho gya h`;
            resetBtn.classList.add('active');
            return;
          }

    })
}

boxes.forEach((box, index) => {
    box.addEventListener('click', () => clickHandler(index));
});


resetBtn.addEventListener('click',init);
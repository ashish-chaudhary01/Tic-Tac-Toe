let buttons = document.querySelectorAll(".box");
let resetbtn = document.querySelector(".reset");
let msg = document.querySelector(".msg");
let count = 0;
let winner = false;
const winerPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

let turn = true; // first turn is of X

const playerTurn = ()=>{
    if(turn){
        msg.textContent = "Player X's Turn";
    }else{
        msg.textContent = "Player O's Turn";
    }
}

buttons.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turn){
            box.style.color = "red";
            box.innerText = "X";
            turn = false;
        }else{
            box.style.color = "yellow";
            box.innerText = "O";
            turn = true;
        }
        count++;
        box.disabled = true;
        playerTurn();
        checkwiner();
        draw();
    })
})

// winner msg print
const winermsg = (winner)=>{
    msg.innerText = `Congratulation Winner Is ${winner}`
}

// disabling buttons
const disablebtn = ()=>{
    for(btn of buttons){
        btn.disabled = true;
    }
}

// enabling buttons for reset
const enablebtn = ()=>{
    for(btn of buttons){
        btn.disabled = false;
    }
}

// reset button event 
resetbtn.addEventListener("click",()=>{
    resetgame();
})

// reset game function
const resetgame = ()=>{
    winner = false;
    turn = true;
    buttons.forEach((box)=>{
        box.innerText = "";
    })
    msg.innerText = "";
    count = 0;
    enablebtn();
}

// draw function
const draw = ()=>{
    if(winner===false && count===9){
        msg.innerText = "DRAW";
    }
}

// checking winner
const checkwiner = ()=>{
    for(let patterns of winerPatterns){
       let val1 = buttons[patterns[0]].innerText;
       let val2 = buttons[patterns[1]].innerText;
       let val3 = buttons[patterns[2]].innerText;

       if(val1 != "" && val2 != "" && val3 != ""){
        if(val1 === val2 & val2 === val3){
            winner = true;
            winermsg(val1);
            disablebtn();
        }
       }
    }
}


let boxes= document.querySelectorAll(".box");
let rst_btn=document.querySelector("#reset-btn");
let new_game= document.querySelector("#new-btn");
let msg_container = document.querySelector(".msg-container");
let msg=document.querySelector("#msg");


let turn0=true;
const winPattern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const resetGame=()=>{
    turn0=true;
    enableBoxes();
    msg_container.classList.add("hide");
};

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turn0){
            box.innerText="0";
            turn0=false;
        }
        else{
            box.innerText="X";
            turn0=true;
        }
        box.disabled=true;
        checkWinner();
    });
});

const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};

const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};

const showWinner=(winner)=>{
    msg.innerText=`Congratulations, Winner is ${winner}`;
    msg_container.classList.remove("hide");
    disableBoxes();
}; 

const checkWinner=()=>{
    for(let pattern of winPattern){
        let postValue1= boxes[pattern[0]].innerText;
        let postValue2= boxes[pattern[1]].innerText;
        let postValue3= boxes[pattern[2]].innerText;

        if(postValue1!=""&& postValue2!=""&&postValue3!=""){
            if(postValue1===postValue2&&postValue2===postValue3){       
                showWinner(postValue1);
            }
        }
    }
};

new_game.addEventListener("click", resetGame);
rst_btn.addEventListener("click", resetGame);
let randomNumber = parseInt(Math.random()*100+1);

const submit = document.querySelector("#subt");
const userInput = document.querySelector("#guessInput");
const guessSlot = document.querySelector("#previousGuesses");
const remaning = document.querySelector("#remainingGuesses");
const  loworHi = document.querySelector(".loworHi");
const startOver = document.querySelector(".info");

const p = document.createElement("p");

let prevGuess = [];
let numGuess = 1; 
let playGame = true;

if(playGame){
    submit.addEventListener("click",(e)=>{
        e.preventDefault();
        const guess = parseInt(userInput.value);
        validateGuess(guess);
    });
};

function validateGuess(guess){
    if(isNaN(guess)){
        alert(`please enter a valid number`)
    }else if(guess < 1){
        alert("please enter a number more than 1")
    }else if(guess > 100){
        alert("please enter a number less than 100")
    }else{
        prevGuess.push(guess)
    
    if(numGuess === 11){
        displayGuess(guess)
        displayMessage(`Game Over. Random number was ${randomNumber}`)
        endGame()
        }else{
            displayGuess(guess)
            checkGuess(guess)
        }
    }
}

function checkGuess(guess){
    if(guess === randomNumber){
        displayMessage(`you gussed it right`)
        endGame()
    }else if(guess < randomNumber){
        displayMessage(`Number is TOOO low`)
    }else if(guess > randomNumber){
        displayMessage(`Number is TOOO High`)
    }
}

function displayGuess(guess){
    userInput.value = ''
    guessSlot.innerHTML = `${guess} `
    numGuess++;
    remaning.innerHTML = `${11 - numGuess}`
}

function displayMessage(message){
    loworHi.innerHTML = `<h2>${message}</h2>`
}

function endGame(){
    userInput.value = '';
    userInput.setAttribute('disabled',"");
    p.classList.add('button');
    p.innerHTML = "<h2>Start new Game</h2>";
    p.style.cursor = "pointer";
    startOver.appendChild(p);
    playGame = false ;
    newGmame();
}

function newGmame(){
    const newGameButton = document.querySelector('.button');
    newGameButton.addEventListener('click',()=>{
        prevGuess = [];
        numGuess = 1 ;
        guessSlot.innerHTML = "" ;
        remaning.innerHTML =  `${11 - numGuess}` ;
        userInput.removeAttribute('disabled');
        startOver.removeChild(p);
        loworHi.innerHTML = "";
         playGame = true 
    })
}
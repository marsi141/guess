const button = document.getElementById("button");
const input = document.getElementById("input");
const playAgain = document.getElementById("playAgain");
let secretNumber = Math.floor(Math.random()*100)+1;
let guess;
let guesses=0;
button.onclick = function() {
    guess=document.getElementById("input").value;
    guess=Number(guess);
    input.value="";
    guesses++;
    
const remain= Math.abs(secretNumber - guess);
        if (guess == secretNumber) {
            document.getElementById("myH5").textContent = `Guesses: ${guesses}`;
            
            document.getElementById("myH3").textContent = "BULLSEYE!You guessed the secret number!";
            document.getElementById("myH3").style.color="green";
            document.getElementById("myH4").textContent = "";
            guesses=0;
        }
        
        else if (guess < 1 || guess > 100) {
            document.getElementById("myH3").textContent = "Please enter a number between 1 and 100.";
        }
        
        else if (remain <= 3) {
            document.getElementById("myH5").textContent = `Guesses: ${guesses}`;
document.getElementById("myH3").textContent = "Scorching Hot";
document.getElementById("myH3").style.color="red";
            if (guess < secretNumber) {
                document.getElementById("myH4").textContent = "Guess Higher!";
            }       
            else if (guess > secretNumber) {
                document.getElementById("myH4").textContent = "Guess Lower!";
            }
}
else if (remain <= 10) {
document.getElementById("myH5").textContent = `Guesses: ${guesses}`;
document.getElementById("myH3").textContent = "Hot  ";
document.getElementById("myH3").style.color="orange";
 if (guess < secretNumber) {
                document.getElementById("myH4").textContent = "Guess Higher!";
            }       
            else if (guess > secretNumber) {
                document.getElementById("myH4").textContent = "Guess Lower!";
            }
}
else if (remain <= 25) {
document.getElementById("myH5").textContent = `Guesses: ${guesses}`;
document.getElementById("myH3").textContent = "Warm  ";
document.getElementById("myH3").style.color="#8B8000";
 if (guess < secretNumber) {
                document.getElementById("myH4").textContent = "Guess Higher!";
            }       
            else if (guess > secretNumber) {
                document.getElementById("myH4").textContent = "Guess Lower!";
            }
}
else if (remain <= 35) {
    document.getElementById("myH5").textContent = `Guesses: ${guesses}`;
document.getElementById("myH3").textContent = "Cool  ";
document.getElementById("myH3").style.color="lightblue";
 if (guess < secretNumber) {
                document.getElementById("myH4").textContent = "Guess Higher!";
            }       
            else if (guess > secretNumber) {
                document.getElementById("myH4").textContent = "Guess Lower!";
            }
}
else if (remain <= 50) {
    document.getElementById("myH5").textContent = `Guesses: ${guesses}`;
document.getElementById("myH3").textContent = "Cold";
document.getElementById("myH3").style.color="blue";

 if (guess < secretNumber) {
                document.getElementById("myH4").textContent = "Guess Higher!";
            }       
            else if (guess > secretNumber) {
                document.getElementById("myH4").textContent = "Guess Lower!";
            }
}
else {
    document.getElementById("myH5").textContent = `Guesses: ${guesses}`;
document.getElementById("myH3").textContent = "Ice Cold  ";
document.getElementById("myH3").style.color="darkblue";
 if (guess < secretNumber) {
                document.getElementById("myH4").textContent = "Guess Higher!";
            }       
            else if (guess > secretNumber) {
                document.getElementById("myH4").textContent = "Guess Lower!";
            } 
}




}

playAgain.onclick = function() {

guesses=0;
document.getElementById("myH3").textContent = "";
document.getElementById("myH5").textContent = `Guesses: ${guesses}`;
    

}


const button = document.getElementById("button");
const input = document.getElementById("input");

let secretNumber = Math.floor(Math.random()*100)+1;
let guess;
button.onclick = function() {
    guess=document.getElementById("input").value;
    guess=Number(guess);
    input.value="";
const remain= Math.abs(secretNumber - guess);
        if (guess == secretNumber) {
            document.getElementById("myH3").textContent = "BULLSEYE! You guessed the secret number!";
            document.getElementById("myH4").textContent = "";
        }
        else if (guess < 1 || guess > 100) {
            document.getElementById("myH3").textContent = "Please enter a number between 1 and 100.";
        }
        else if (remain <= 3) {
document.getElementById("myH3").textContent = "Scorching Hot";
            if (guess < secretNumber) {
                document.getElementById("myH4").textContent = "Guess Higher!";
            }       
            else if (guess > secretNumber) {
                document.getElementById("myH4").textContent = "Guess Lower!";
            }
}
else if (remain <= 10) {
document.getElementById("myH3").textContent = "Hot  ";
 if (guess < secretNumber) {
                document.getElementById("myH4").textContent = "Guess Higher!";
            }       
            else if (guess > secretNumber) {
                document.getElementById("myH4").textContent = "Guess Lower!";
            }
}
else if (remain <= 25) {
document.getElementById("myH3").textContent = "Warm  ";
 if (guess < secretNumber) {
                document.getElementById("myH4").textContent = "Guess Higher!";
            }       
            else if (guess > secretNumber) {
                document.getElementById("myH4").textContent = "Guess Lower!";
            }
}
else if (remain <= 35) {
document.getElementById("myH3").textContent = "Cool  ";
 if (guess < secretNumber) {
                document.getElementById("myH4").textContent = "Guess Higher!";
            }       
            else if (guess > secretNumber) {
                document.getElementById("myH4").textContent = "Guess Lower!";
            }
}
else if (remain <= 50) {
document.getElementById("myH3").textContent = "Cold";
 if (guess < secretNumber) {
                document.getElementById("myH4").textContent = "Guess Higher!";
            }       
            else if (guess > secretNumber) {
                document.getElementById("myH4").textContent = "Guess Lower!";
            }
}
else {
document.getElementById("myH3").textContent = "Ice Cold  ";
 if (guess < secretNumber) {
                document.getElementById("myH4").textContent = "Guess Higher!";
            }       
            else if (guess > secretNumber) {
                document.getElementById("myH4").textContent = "Guess Lower!";
            } 
}



}




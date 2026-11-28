const button = document.getElementById("button");
const input = document.getElementById("input");

let secretNumber = Math.floor(Math.random()*100)+1;
let guess;
button.onclick = function() {
    guess=document.getElementById("input").value;
    guess=Number(guess);
const remain= Math.abs(secretNumber - guess);
        if (guess == secretNumber) {
            document.getElementById("myH3").textContent = "BULLSEYE! You guessed the secret number!";
        }

        
        else if (remain <= 3) {
document.getElementById("myH3").textContent = "Scorching Hot";

}
else if (remain <= 10) {
document.getElementById("myH3").textContent = "Hot";
}
else if (remain <= 25) {
document.getElementById("myH3").textContent = "Warm";
}
else if (remain <= 35) {
document.getElementById("myH3").textContent = "Cool";
}
else if (remain <= 50) {
document.getElementById("myH3").textContent = "Cold";
}
else {
document.getElementById("myH3").textContent = "Ice Cold";
}



}




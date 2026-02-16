let randomNumber = Math.floor(Math.random() * 10) + 1;
let userGuess;
let attempts = 0;

// Prompt user for a number between 1 and 10, or type 999 to exit.
// Create while loop that continues for as long as the user guesses are incorrect.
p = "Pick a number 1-10 or type 999 to exit.";
while (userGuess !== randomNumber) {
    var p;
    userGuess = Number(prompt(p));
    attempts++;

    if (userGuess === 999) break;
    if (userGuess < randomNumber && userGuess > 0) p = "Too low!";
    else if (userGuess > randomNumber && userGuess < 11) p = "Too high!";
    else if (userGuess != randomNumber) p = "Invalid input. Try again.";
    else break;
}
if (userGuess === 999) alert("You had " + attempts + " attempt(s)");
else alert("You've won in " + attempts + " attempts!");
// Loop should count the number of guesses.
// Loop should exit if user enters 999 and not display "Too high!"
// If the guess is too low, the user should be promped "Too low!" and be able to guess again.
// If the guess is too high, the user should be promped 'Too high!" and be able to guess again.
// If anything else is entered, the user should be prompted that their input is invalid and 
// to guess again.

// If the guess is correct, the user should be alerted of their win and 
// be told the number of guesses they made.
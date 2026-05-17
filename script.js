function playGame() {
    // Generate a random number between 0 and 10
    const randomNum = Math.floor(Math.random() * 11);

    // Get the user's input
    const userInput = document.getElementById("userInput").value;

    // Result element
    const result = document.getElementById("result");

    // Check if the numbers match
    if (userInput === "") {
        result.textContent = "Please enter a number!";
        result.style.color = "orange";
    } else if (parseInt(userInput) === randomNum) {
        result.textContent = "Congrats! You guessed it right. The number was ${randomNum}.";
        result.style.color = "green";
    } else {
        result.textContent = "Better luck next time! The number was ${randomNum}.";
        result.style.color = "red";
    }
}
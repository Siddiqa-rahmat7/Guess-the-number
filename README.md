# Guess the Number

A command-line number guessing game where you try to guess a randomly generated number between 1 and 100.

## How to Play

- The computer generates a random number between 1 and 100.
- You enter guesses, and the game provides hints:
  - "Your number is greater than the actual number" if your guess is too high.
  - "Your number is smaller than the actual number" if your guess is too low.
- The game counts the number of attempts until you guess correctly.

## How to Run

1. Make sure you have Node.js installed.
2. Install dependencies: `npm install`
3. Run the game: `node index.js`
4. Enter your guesses when prompted.

## Technologies Used

- Node.js
- prompt-sync (for user input)
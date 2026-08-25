import { useState } from "react";
import "./App.css";

function App() {
  const [secretNumber, setSecretNumber] = useState(
    Math.floor(Math.random() * 100) + 1
  );

  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  function checkGuess() {
    const userGuess = Number(guess);

    if (guess === "") {
      setMessage("Enter a number!");
      return;
    }

    setAttempts(attempts + 1);

    if (userGuess === secretNumber) {
      setMessage("Correct! 🎉");
      setGameOver(true);
    } else if (userGuess > secretNumber) {
      setMessage("Too high! 📈");
    } else {
      setMessage("Too low! 📉");
    }
  }

  function resetGame() {
    setSecretNumber(Math.floor(Math.random() * 100) + 1);
    setGuess("");
    setAttempts(0);
    setMessage("");
    setGameOver(false);
  }

  return (
    <div>
      <h1>Number Guessing Game 🎯</h1>

      <p>Guess a number between 1 and 100</p>

      <input
        type="number"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        disabled={gameOver}
      />

      <button onClick={checkGuess} disabled={gameOver}>
        Guess
      </button>

      <h2>{message}</h2>

      <p>Attempts: {attempts}</p>

      <button onClick={resetGame}>Reset Game</button>
    </div>
  );
}

export default App;
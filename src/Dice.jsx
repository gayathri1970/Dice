import React, { useState, useEffect } from "react";
import "./Dice.css";

import dice1 from "./assets/dice-1.png";
import dice2 from "./assets/dice-2.png";
import dice3 from "./assets/dice-3.png";
import dice4 from "./assets/dice-4.png";
import dice5 from "./assets/dice-5.png";
import dice6 from "./assets/dice-6.png";

const diceImages = [dice1, dice2, dice3, dice4, dice5, dice6];

function DiceGame() {
  const [dice, setDice] = useState(1);
  const [isRolling, setIsRolling] = useState(false);
  const [scores, setScores] = useState([0, 0]);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [message, setMessage] = useState("Player 1 starts!");
  const targetScore = 20;

  const rollDice = () => {
    if (isRolling) return;
    if (scores[0] >= targetScore || scores[1] >= targetScore) return;

    setIsRolling(true);
    setMessage(`🎲 Player ${currentPlayer + 1} is rolling...`);

    setTimeout(() => {
      const newDice = Math.floor(Math.random() * 6) + 1;
      setDice(newDice);

      const updatedScores = [...scores];
      updatedScores[currentPlayer] += newDice;
      setScores(updatedScores);

      if (updatedScores[currentPlayer] >= targetScore) {
        setMessage(`🏆 Player ${currentPlayer + 1} Wins!`);
        setIsRolling(false);
        return;
      }

      // Switch player
      const nextPlayer = currentPlayer === 0 ? 1 : 0;
      setCurrentPlayer(nextPlayer);
      setMessage(nextPlayer === 0 ? "Your turn!" : " Computer's turn...");
      setIsRolling(false);
    }, 1000);
  };

  // Automatically trigger the computer’s roll
  useEffect(() => {
    if (
      currentPlayer === 1 &&
      scores[0] < targetScore &&
      scores[1] < targetScore
    ) {
      const timer = setTimeout(() => {
        rollDice();
      }, 1500); // computer waits 1.5 s before rolling
      return () => clearTimeout(timer);
    }
  }, [currentPlayer]);

  const restartGame = () => {
    setDice(1);
    setScores([0, 0]);
    setCurrentPlayer(0);
    setMessage("Player 1 starts!");
  };

  return (
    <div className="dice-game">
      <h1>🎲 Player vs Computer Dice Game</h1>

      <div className="game-board">
        {/* Player 1 */}
        <div className={`player ${currentPlayer === 0 ? "active" : ""}`}>
          <h2>Player 1</h2>
          <p>Score: {scores[0]}</p>
        </div>

        {/* Dice area */}
        <div
          className={`dice-container ${
            currentPlayer === 0 ? "left" : "right"
          } ${isRolling ? "rolling" : ""}`}
        >
          <img src={diceImages[dice - 1]} alt={`dice-${dice}`} />
        </div>

        {/* Computer */}
        <div className={`player ${currentPlayer === 1 ? "active" : ""}`}>
          <h2>Computer</h2>
          <p>Score: {scores[1]}</p>
        </div>
      </div>

      <p className={message.includes("Wins") ? "win" : ""}>{message}</p>

      <button
        onClick={rollDice}
        disabled={
          isRolling ||
          currentPlayer === 1 || // disable button on computer’s turn
          scores[0] >= targetScore ||
          scores[1] >= targetScore
        }
      >
        {isRolling ? "Spinning..." : "Roll Dice 🎲"}
      </button>

      <button onClick={restartGame}>Restart 🔁</button>
    </div>
  );
}

export default DiceGame;

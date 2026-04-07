import { useState } from "react";

function App() {
  const [userMove, setUserMove] = useState("");
  const [computerMove, setComputerMove] = useState("");
  const [result, setResult] = useState("");
  const [rounds, setRounds] = useState(0);
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState([]);

  const moves = ["Rock", "Paper", "Scissors"];

  const getEmoji = (move) => {
    if (move === "Rock") return "🪨";
    if (move === "Paper") return "📜";
    if (move === "Scissors") return "✂️";
    return "";
  };

  const getWinner = (user, comp) => {
    if (user === comp) return "Draw";

    if (
      (user === "Rock" && comp === "Scissors") ||
      (user === "Paper" && comp === "Rock") ||
      (user === "Scissors" && comp === "Paper")
    ) {
      return "You";
    }

    return "Computer";
  };

  const handleClick = (move) => {
    const compMove = moves[Math.floor(Math.random() * 3)];

    setUserMove(move);
    setComputerMove(compMove);

    const winner = getWinner(move, compMove);
    setResult(winner);

    setRounds((prev) => prev + 1);

    if (winner === "You") {
      setStreak((prev) => prev + 1);
    } else {
      setStreak(0);
    }

    setHistory((prev) => [
      ...prev,
      { user: move, computer: compMove, winner },
    ]);
  };

  const resetGame = () => {
    setUserMove("");
    setComputerMove("");
    setResult("");
    setRounds(0);
    setStreak(0);
    setHistory([]);
  };

  return (
    <div
      style={{
        textAlign: "center",
        fontFamily: "Arial",
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
        paddingTop: "30px",
      }}
    >
      <h1>Rock Paper Scissor</h1>

      <h2>
        🤖 : {getEmoji(computerMove)} vs 🧑 : {getEmoji(userMove)}
      </h2>

      <h3>Result: {result || "-"}</h3>

      <p>Rounds: {rounds} | Streak: {streak}</p>

      <div>
        <button
          onClick={() => handleClick("Rock")}
          style={{ margin: "10px", padding: "10px", fontSize: "20px" }}
        >
          🪨
        </button>

        <button
          onClick={() => handleClick("Paper")}
          style={{ margin: "10px", padding: "10px", fontSize: "20px" }}
        >
          📜
        </button>

        <button
          onClick={() => handleClick("Scissors")}
          style={{ margin: "10px", padding: "10px", fontSize: "20px" }}
        >
          ✂️
        </button>
      </div>

      <button
        onClick={resetGame}
        style={{ marginTop: "10px", padding: "8px 15px" }}
      >
        🔄 Reset Game
      </button>

      <h3 style={{ marginTop: "20px" }}>📜 Move History</h3>

      {history.length === 0 ? (
        <p>No moves yet</p>
      ) : (
        <table
          style={{
            margin: "20px auto",
            width: "50%",
            borderCollapse: "collapse",
            backgroundColor: "white",
          }}
        >
          <thead>
            <tr>
              <th style={cellStyle}>Round</th>
              <th style={cellStyle}>You</th>
              <th style={cellStyle}>Computer</th>
              <th style={cellStyle}>Result</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item, index) => (
              <tr key={index}>
                <td style={cellStyle}>{index + 1}</td>
                <td style={cellStyle}>{getEmoji(item.user)}</td>
                <td style={cellStyle}>{getEmoji(item.computer)}</td>
                <td style={cellStyle}>{item.winner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const cellStyle = {
  border: "1px solid #ccc",
  padding: "10px",
};

export default App;
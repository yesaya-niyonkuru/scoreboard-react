import { useState } from "react";

function App() {
  const [playerAScore, setPlayerAScore] = useState(0);
  const [playerBScore, setPlayerBScore] = useState(0);

  return (
    <div>
      <p>Count A: {playerAScore}</p>
      <p>Count B: {playerBScore}</p>

      <button
        onClick={() => {
          setPlayerAScore((prev) => prev + 1);
        }}
      >
        {" "}
        +1 A
      </button>

      <button
        onClick={() => {
          setPlayerBScore((prev) => prev + 1);
        }}
      >
        {" "}
        +1 B
      </button>

      <button
        onClick={() => {
          console.log("reset");
          setPlayerAScore(0);
          setPlayerBScore(0);
        }}
      >
        Reset
      </button>
    </div>
  );
}

export default App;

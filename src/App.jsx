import { useState } from "react";
import Quiz from "./components/Quiz";

function App() {
  const [started, setStarted] = useState(false);

  return (
    <>
      {started ? (
        <main>
          <Quiz />
        </main>
      ) : (
        <div className="landing">
          <h1>React Quiz</h1>
          <p>Test your knowledge and have fun!</p>
          <button onClick={() => setStarted(true)}>Play</button>
        </div>
      )}
    </>
  );
}

export default App;

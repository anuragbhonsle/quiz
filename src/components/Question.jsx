import { useState } from "react";
import QuestionTimer from "./QuestionTimer";
import Answers from "./Answers";
import QUESTIONS from "../questions";

export default function Question({
  questionIndex,
  onSelectAnswer,
  onSkipAnswer,
}) {
  const [answer, setAnswer] = useState({
    selectedAnswer: "",
    isCorrect: null,
  });

  // ⏱️ Timer logic
  let timer = 10000;

  if (answer.selectedAnswer && answer.isCorrect === null) {
    timer = 1000;
  }

  if (answer.isCorrect !== null) {
    timer = 2000;
  }

  function handleSetAnswer(selected) {
    // 1️⃣ Lock the answer instantly
    setAnswer({
      selectedAnswer: selected,
      isCorrect: null,
    });

    // 2️⃣ Validate fast (feels instant)
    setTimeout(() => {
      setAnswer({
        selectedAnswer: selected,
        isCorrect: selected === QUESTIONS[questionIndex].answers[0],
      });
    }, 300);

    // 3️⃣ Move to next question after feedback
    setTimeout(() => {
      onSelectAnswer(selected);
    }, 1300);
  }

  // 🎨 Answer state for UI
  let answerState = "";

  if (answer.selectedAnswer && answer.isCorrect !== null) {
    answerState = answer.isCorrect ? "correct" : "wrong";
  } else if (answer.selectedAnswer) {
    answerState = "answered";
  }

  return (
    <div id="question">
      <QuestionTimer
        timeout={timer}
        onTimeout={answer.selectedAnswer === "" ? onSkipAnswer : null}
        mode={answerState}
      />

      <h2>{QUESTIONS[questionIndex].text}</h2>

      <Answers
        key={questionIndex}
        answers={QUESTIONS[questionIndex].answers}
        selectedAnswer={answer.selectedAnswer}
        answerState={answerState}
        onSelect={handleSetAnswer}
      />
    </div>
  );
}

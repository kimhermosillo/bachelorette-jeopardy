"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type CategoryKey = "bridaltrivia" | "groomtrivia" | "coupletrivia" | "geography" | "generaltrivia" | "morecoupletrivia";

type Question = {
  id: string;
  category: CategoryKey;
  value: number;
  question: string;
  answer: string; // store lowercase for matching
};

const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: "bridaltrivia", label: "👰 BRiDAL TRiViA" },
  { key: "geography", label: "🗺️ GEOGRAPHY" },
  { key: "groomtrivia", label: "🤵 GROOM TRiViA" },
  { key: "generaltrivia", label: "😵‍💫 GENERAL" },
  { key: "coupletrivia", label: "💒 COUPLE TRiViA" },
  { key: "morecoupletrivia", label: "💒 COUPLE TRiViA 2" },
];

const QUESTIONS: Question[] = [
  // Bridal Trivia
  { id: "b-200", category: "bridaltrivia", value: 200, question: "Angie has a certain certification... what is it?", answer: "yoga".toLowerCase() },
  { id: "b-400", category: "bridaltrivia", value: 400, question: "Angie moved to Colorado with WHAT boyfriend???", answer: "Troy".toLowerCase() },
  { id: "b-600", category: "bridaltrivia", value: 600, question: "What is her middle name?", answer: "Dawn".toLowerCase() },
  { id: "b-1000", category: "bridaltrivia", value: 800, question: "What's Angie's favorite cocktail", answer: "spicy margarita".toLowerCase() },
  { id: "b-800", category: "bridaltrivia", value: 1000, question: "Angie appears in a commercial for a brand... what brand was that???", answer: "Browning".toLowerCase() },

  // Groom Trivia
  { id: "g-200", category: "groomtrivia", value: 200, question: "What is the Hunters favorite baseball team?", answer: "Dodgers".toLowerCase() },
  { id: "g-400", category: "groomtrivia", value: 400, question: "What is Hunter's sisters name?", answer: "katie".toLowerCase() },
  { id: "g-600", category: "groomtrivia", value: 600, question: "What is Hunter's middle name?", answer: "Whitfield".toLowerCase() },
  { id: "g-800", category: "groomtrivia", value: 800, question: "What position did Hunter play in football", answer: "Wide receiver".toLowerCase() },
  { id: "g-1000", category: "groomtrivia", value: 1000, question: "What is Hunters favorite cocktail?", answer: "Whiskey neat".toLowerCase() },

  // Couple Trivia
  { id: "f-200", category: "coupletrivia", value: 200, question: "Where did the happy couple meet?", answer: "Viewhouse" },
  { id: "f-400", category: "coupletrivia", value: 400, question: "Where did Hunter propose?", answer: "Grand Haven" },
  { id: "f-600", category: "coupletrivia", value: 600, question: "Who said I love you first?", answer: "hunter" },
  { id: "f-800", category: "coupletrivia", value: 800, question: "Whats their favorite hobby to do together?", answer: "golf" },
  { id: "f-1000", category: "coupletrivia", value: 1000, question: "When is Brooks birthday?", answer: "January 16" },

  // Geography
  { id: "p-200", category: "geography", value: 200, question: "What is a country in Asia that Angie visited?", answer: "thailand" },
  { id: "p-1000", category: "geography", value: 400, question: "What state did Angie and Hunter first move to together?", answer: "florida" },
  { id: "p-600", category: "geography", value: 600, question: "What is the tallest mountain in the world?", answer: "everest" },
  { id: "p-800", category: "geography", value: 800, question: "What is a country in Africa that Angie visited?", answer: "Kenya" },
  { id: "p-400", category: "geography", value: 1000, question: "What city did Angie go to college in?", answer: "mt pleasant" },

  // General Trivia
  { id: "w-200", category: "generaltrivia", value: 200, question: "What’s Angies favorie color", answer: "green" },
  { id: "w-400", category: "generaltrivia", value: 400, question: "What sport did Angie play in college?", answer: "volleyball" },
  { id: "w-1000", category: "generaltrivia", value: 600, question: "What's Angie's dogs name?", answer: "lobster" },
  { id: "w-800", category: "generaltrivia", value: 800, question: "What's Angies nickname?", answer: "lucy" },
  { id: "w-600", category: "generaltrivia", value: 1000, question: "What's Angie's sign?", answer: "virgo" },

   // Random Trivia 2
   { id: "gt-200", category: "morecoupletrivia", value: 200, question: "How long have they been together?", answer: "debatable" },
   { id: "gt-400", category: "morecoupletrivia", value: 400, question: "Who’s the better cook?", answer: "hunter" },
   { id: "gt-1000", category: "morecoupletrivia", value: 600, question: "Who’s more competitive", answer: "angie" },
   { id: "gt-800", category: "morecoupletrivia", value: 800, question: "Name all the Bockheim siblings in order", answer: "sarah, becky, joe, angie" },
   { id: "gt-600", category: "morecoupletrivia", value: 1000, question: "What year did Angie and Hunter rekindle?", answer: "2020" },
 ];


//  new questions
// who is angies celeb crush
// what is angies favorite food
// what is angies favorite movie
// when did angie meet the parents
// what is the most epensive thing angie has ever bought and forgot
// 


function byCategory(key: CategoryKey, list: Question[]) {
  return list.filter(q => q.category === key).sort((a, b) => a.value - b.value);
}

export default function Page() {
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState<Set<string>>(new Set());
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState<Question | null>(null);
  const [feedback, setFeedback] = useState<{ text: string; type: "correct" | "incorrect" | "" }>({ text: "", type: "" });
  const inputRef = useRef<HTMLInputElement | null>(null);

  const columns = useMemo(() => CATEGORIES.map(c => ({ ...c, items: byCategory(c.key, QUESTIONS) })), []);

  function openQuestion(q: Question) {
    if (answered.has(q.id)) return;
    setActive(q);
    setFeedback({ text: "", type: "" });
    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
    setActive(null);
    setFeedback({ text: "", type: "" });
  }

  function normalize(s: string) {
    return s.trim().toLowerCase();
  }

  function submitAnswer() {
    if (!active || !inputRef.current) return;
    const user = normalize(inputRef.current.value);
    const correct = normalize(active.answer);

    const isExact = user === correct;
    const isContained = user.length > 2 && correct.includes(user);

    const delta = isExact || isContained ? active.value : -active.value;
    setScore(prev => prev + delta);

    setFeedback({
      text: isExact || isContained
        ? `Correct! The answer is: ${active.answer}`
        : `Incorrect. The correct answer is: ${active.answer}`,
      type: isExact || isContained ? "correct" : "incorrect",
    });

    setAnswered(prev => new Set(prev).add(active.id));

    setTimeout(() => {
      closeModal();
    }, 3000);
  }

  function resetGame() {
    setScore(0);
    setAnswered(new Set());
    closeModal();
  }

  useEffect(() => {
    if (isOpen && inputRef.current) inputRef.current.focus();
  }, [isOpen]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Enter" && isOpen) {
        e.preventDefault();
        submitAnswer();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, active]);

  return (
    <div className="game-container">
      <div className="header">
        <h1 className="title">💍 BACHELORETTE JEOPARDY! 💍</h1>
        <div className="score">Score: ${score.toLocaleString()}</div>
      </div>

      <div className="board">
  {columns.map((col) => (
    <div key={col.key} className="category-column">
      <div className="category-header">{col.label}</div>
      {col.items.map((q) => {
        const used = answered.has(q.id);
        return (
          <button
            key={q.id}
            className={`question-cell${used ? " answered" : ""}`}
            onClick={() => openQuestion(q)}
            disabled={used}
          >
            {used ? "ANSWERED" : `$${q.value}`}
          </button>
        );
      })}
    </div>
  ))}
</div>
      <div style={{ textAlign: "center" }}>
        <button className="reset-btn" onClick={resetGame}>New Game</button>
      </div>

      {isOpen && active && (
        <div className="modal" onClick={(e) => e.currentTarget === e.target && closeModal()}>
          <div className="modal-content" role="dialog" aria-modal="true" aria-labelledby="questionText">
            <div id="questionText" className="question-text">{active.question}</div>
            <input ref={inputRef} type="text" className="answer-input" placeholder="What is...?" />
            <div className="modal-buttons">
              <button className="btn btn-submit" onClick={submitAnswer}>Submit Answer</button>
              <button className="btn btn-close" onClick={closeModal}>Close</button>
            </div>
            {feedback.text && (
              <div className={`feedback ${feedback.type}`}>{feedback.text}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}


import { useEffect, useState } from 'react';

export default function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    fetch('http://localhost:5000/quiz?level=easy&topic=React')
      .then(res => res.json())
      .then(setQuestions);
  }, []);

  if (!questions[index]) return <h2>Score: {score}</h2>;

  return (
    <div>
      <h3>{questions[index].question}</h3>
      {questions[index].options.map((o, i) => (
        <button key={i} onClick={() => {
          if (o.correct) setScore(score + 1);
          setIndex(index + 1);
        }}>
          {o.text}
        </button>
      ))}
    </div>
  );
}

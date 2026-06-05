import { useState } from 'react';
import PageHeader from '../components/common/PageHeader.jsx';
import { quizQuestions } from '../data/mockData.js';

export default function QuizAttempt() {
  const [current, setCurrent] = useState(0);
  const question = quizQuestions[current];
  return (
    <>
      <PageHeader eyebrow="Student Quiz Engine" title="Warehouse Concepts Quiz" description="Timed learner-facing quiz experience with progress tracking and score calculation." action={<button className="dangerBtn">Submit Quiz</button>} />
      <div className="attemptShell">
        <div className="panel attemptPanel"><div className="attemptMeta"><span>Question {current + 1} of {quizQuestions.length}</span><strong>18:42 remaining</strong></div><div className="progress"><span style={{ width: `${((current + 1) / quizQuestions.length) * 100}%` }} /></div><h2>{question.question}</h2><div className="answerList">{question.options.map((option) => <button key={option}>{option}</button>)}</div><div className="buttonGroup spread"><button className="ghostBtn" disabled={current === 0} onClick={() => setCurrent(Math.max(0, current - 1))}>Previous</button><button className="primaryBtn" onClick={() => setCurrent(Math.min(quizQuestions.length - 1, current + 1))}>Next</button></div></div>
        <aside className="panel"><h3>Quiz Rules</h3><ul className="cleanList"><li>Passing score: 80%</li><li>Attempts allowed: 3</li><li>Answers visible after submission</li><li>Certificate unlocks after passing</li></ul></aside>
      </div>
    </>
  );
}

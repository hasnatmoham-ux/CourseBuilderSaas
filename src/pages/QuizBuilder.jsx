import PageHeader from '../components/common/PageHeader.jsx';
import Badge from '../components/common/Badge.jsx';
import { quizQuestions } from '../data/mockData.js';

export default function QuizBuilder() {
  return (
    <>
      <PageHeader eyebrow="Assessment Studio" title="Quiz Builder" description="Create assessments with passing rules, time limits, retries, explanations and AI-generated questions." action={<button className="primaryBtn">Generate Questions With AI</button>} />
      <div className="quizGrid">
        <div className="panel"><h3>Quiz Settings</h3><div className="formStack"><label>Quiz Title<input defaultValue="Warehouse Concepts Quiz" /></label><label>Linked Course<select><option>Data Engineering Foundations</option></select></label><label>Passing Score<input defaultValue="80" /></label><label>Time Limit<input defaultValue="20 minutes" /></label><label>Retry Attempts<input defaultValue="3" /></label></div></div>
        <div className="panel questionPanel"><div className="panelHeader"><h3>Questions</h3><Badge type="info">3 Questions</Badge></div>{quizQuestions.map((q) => <div className="questionCard" key={q.id}><div className="questionTop"><strong>{q.question}</strong><Badge>Multiple Choice</Badge></div><div className="optionGrid">{q.options.map((opt) => <span className={opt === q.answer ? 'correctOption' : ''} key={opt}>{opt}</span>)}</div><p><b>Explanation:</b> {q.answer} is the correct answer for this concept.</p></div>)}<button className="ghostBtn fullBtn">Add Question</button></div>
      </div>
    </>
  );
}

import PageHeader from '../components/common/PageHeader.jsx';
import Badge from '../components/common/Badge.jsx';

export default function QuizResult() {
  const rows = [ ['Data Pipelines', '90%', 'Strong'], ['Data Warehousing', '78%', 'Needs Review'], ['Streaming Concepts', '84%', 'Good'] ];
  return (
    <>
      <PageHeader eyebrow="Result Review" title="Quiz Result" description="Learners get instant scoring, topic breakdown, recommendations and next steps." action={<button className="primaryBtn">Continue Course</button>} />
      <div className="resultHero"><div><span>Score</span><strong>86%</strong><Badge type="success">Passed</Badge></div><div><span>Correct Answers</span><strong>18/21</strong></div><div><span>Time Used</span><strong>14 min</strong></div><div><span>Attempt</span><strong>1 of 3</strong></div></div>
      <div className="gridTwo"><div className="panel tablePanel"><h3>Topic Breakdown</h3><table><thead><tr><th>Topic</th><th>Score</th><th>Status</th></tr></thead><tbody>{rows.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td><Badge type={r[2] === 'Needs Review' ? 'warning' : 'success'}>{r[2]}</Badge></td></tr>)}</tbody></table></div><div className="panel aiBox resultAi"><h3>AI Feedback</h3><p>You performed strongly in pipeline orchestration but should review warehouse modeling concepts, especially star schema and fact/dimension tables.</p><button className="ghostBtn">Create Study Plan</button></div></div>
    </>
  );
}

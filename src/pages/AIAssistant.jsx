import PageHeader from '../components/common/PageHeader.jsx';
import { Sparkles } from 'lucide-react';

export default function AIAssistant() {
  return (
    <>
      <PageHeader eyebrow="AI Workspace" title="AI Course Assistant" description="Generate course outlines, lesson objectives, quizzes, learner feedback and certificate wording." action={<button className="primaryBtn"><Sparkles size={16}/> Generate</button>} />
      <div className="aiWorkspace">
        <div className="panel"><h3>Prompt Builder</h3><div className="formStack"><label>Course Topic<input defaultValue="Cloud Data Engineering" /></label><label>Target Audience<select><option>Intermediate Data Engineers</option><option>Beginners</option><option>Managers</option></select></label><label>Difficulty<select><option>Intermediate</option><option>Advanced</option></select></label><label>Learning Outcome<textarea rows="6" defaultValue="Learners should understand cloud storage, batch pipelines, streaming, data quality, orchestration and warehouse modeling." /></label></div><button className="primaryBtn fullBtn">Generate Course Outline</button></div>
        <div className="panel generatedOutput"><span className="eyebrow">Generated Output</span><h2>Cloud Data Engineering Course Outline</h2><ol><li>Introduction to Cloud Data Platforms</li><li>Data Storage and Warehousing</li><li>Batch Processing with Spark</li><li>Streaming Pipelines with Kafka</li><li>Data Quality and Monitoring</li><li>Final Assessment and Certificate</li></ol><div className="aiBox"><Sparkles size={18}/><p>Suggested quiz difficulty: intermediate with 25 questions and an 80% passing rule.</p></div></div>
      </div>
    </>
  );
}

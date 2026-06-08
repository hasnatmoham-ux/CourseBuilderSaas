import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import PageHeader from '../components/common/PageHeader.jsx';
import { enrollmentData } from '../data/mockData.js';

export default function Analytics() {
  return (
    <>
      <PageHeader eyebrow="Learning Intelligence" title="Analytics" description="Analyze enrollments, completion rates, quiz scores, weak topics and certificate trends." action={<button className="primaryBtn">Export Report</button>} />
      <div className="statsGrid"><div className="statCard blue"><span>Average Quiz Score</span><div className="statValue">81%</div><small>+4% improvement</small></div><div className="statCard green"><span>Pass Rate</span><div className="statValue">76%</div><small>Across all quizzes</small></div><div className="statCard purple"><span>Top Course</span><div className="statValue">AI Bootcamp</div><small>512 enrollments</small></div><div className="statCard orange"><span>Verification Count</span><div className="statValue">1,920</div><small>Certificate checks</small></div></div>
      <div className="panel"><h3>Enrollments vs Completions</h3><ResponsiveContainer width="100%" height={320}><BarChart data={enrollmentData}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="month"/><YAxis/><Tooltip/><Bar dataKey="enrollments" fill="#2563eb" radius={[8,8,0,0]}/><Bar dataKey="completions" fill="#10b981" radius={[8,8,0,0]}/></BarChart></ResponsiveContainer></div>
    </>
  );
}

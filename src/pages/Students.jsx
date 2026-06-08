import PageHeader from '../components/common/PageHeader.jsx';
import Badge from '../components/common/Badge.jsx';
import { students } from '../data/mockData.js';

export default function Students() {
  return (
    <>
      <PageHeader eyebrow="Learner Management" title="Students" description="Manage enrollments, monitor progress, inspect quiz scores and issue certificates manually." action={<button className="primaryBtn">Enroll Student</button>} />
      <div className="panel tablePanel"><table><thead><tr><th>Student</th><th>Courses</th><th>Progress</th><th>Quiz Score</th><th>Certificates</th><th>Status</th><th>Action</th></tr></thead><tbody>{students.map((s) => <tr key={s.email}><td><strong>{s.name}</strong><span>{s.email}</span></td><td>{s.courses}</td><td><div className="progress tableProgress"><span style={{ width: `${s.progress}%` }} /></div>{s.progress}%</td><td>{s.score}%</td><td>{s.certificates}</td><td><Badge type={s.status === 'Active' ? 'success' : s.status === 'Inactive' ? 'danger' : 'warning'}>{s.status}</Badge></td><td><button className="ghostBtn">Profile</button></td></tr>)}</tbody></table></div>
    </>
  );
}

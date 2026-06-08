import PageHeader from '../components/common/PageHeader.jsx';
import Badge from '../components/common/Badge.jsx';
import { certificates } from '../data/mockData.js';

export default function Certificates() {
  return (
    <>
      <PageHeader eyebrow="Credential Operations" title="Certificates" description="Generate, verify, revoke, regenerate and download learner certificates." action={<button className="primaryBtn">Design Certificate</button>} />
      <div className="certificateLayout">
        <div className="panel tablePanel"><table><thead><tr><th>Certificate ID</th><th>Student</th><th>Course</th><th>Issue Date</th><th>Status</th><th>Actions</th></tr></thead><tbody>{certificates.map((c) => <tr key={c.id}><td><strong>{c.id}</strong></td><td>{c.student}</td><td>{c.course}</td><td>{c.issueDate}</td><td><Badge type={c.status === 'Issued' ? 'success' : 'warning'}>{c.status}</Badge></td><td><button className="ghostBtn">Preview</button></td></tr>)}</tbody></table></div>
        <div className="certificateCanvas"><span>Certificate of Completion</span><h2>Sarah Khan</h2><p>has successfully completed</p><h3>Data Engineering Foundations</h3><small>Certificate ID: CERT-2026-0012</small><div className="signature">Mohammad Hasnat</div></div>
      </div>
    </>
  );
}

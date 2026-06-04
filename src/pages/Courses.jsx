import PageHeader from '../components/common/PageHeader.jsx';
import Badge from '../components/common/Badge.jsx';
import { courses } from '../data/mockData.js';

export default function Courses() {
  return (
    <>
      <PageHeader eyebrow="Course Management" title="Courses" description="Create, publish, duplicate and manage all courses across the platform." action={<button className="primaryBtn">Create Course</button>} />
      <div className="toolbar"><input placeholder="Search courses..." /><select><option>All Status</option><option>Published</option><option>Draft</option></select><select><option>All Categories</option><option>Data</option><option>AI</option><option>Frontend</option></select></div>
      <div className="panel tablePanel"><table><thead><tr><th>Course</th><th>Category</th><th>Instructor</th><th>Lessons</th><th>Students</th><th>Completion</th><th>Status</th><th>Actions</th></tr></thead><tbody>{courses.map((course) => <tr key={course.id}><td><strong>{course.title}</strong><span>{course.level} · {course.price}</span></td><td>{course.category}</td><td>{course.instructor}</td><td>{course.lessons}</td><td>{course.students}</td><td><div className="progress tableProgress"><span style={{ width: `${course.completion}%` }} /></div>{course.completion}%</td><td><Badge type={course.status === 'Published' ? 'success' : 'warning'}>{course.status}</Badge></td><td><button className="ghostBtn">Edit</button></td></tr>)}</tbody></table></div>
    </>
  );
}

import { Bell, Search, Plus } from 'lucide-react';

export default function Header() {
  return (
    <header className="topbar">
      <div className="searchBox">
        <Search size={18} />
        <input placeholder="Search courses, students, quizzes..." />
      </div>
      <div className="topbarActions">
        <button className="primaryBtn"><Plus size={16} /> Create Course</button>
        <button className="iconBtn"><Bell size={18} /></button>
        <div className="avatar">MH</div>
      </div>
    </header>
  );
}

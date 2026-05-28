import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Wand2, GraduationCap, ClipboardCheck, Users, Award, BarChart3, Settings, Sparkles } from 'lucide-react';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/courses', label: 'Courses', icon: BookOpen },
  { to: '/builder', label: 'Course Builder', icon: Wand2 },
  { to: '/quizzes', label: 'Quiz Builder', icon: ClipboardCheck },
  { to: '/quiz-attempt', label: 'Quiz Engine', icon: GraduationCap },
  { to: '/students', label: 'Students', icon: Users },
  { to: '/certificates', label: 'Certificates', icon: Award },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/ai-assistant', label: 'AI Assistant', icon: Sparkles },
  { to: '/settings', label: 'Settings', icon: Settings }
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brandIcon">C</div>
        <div>
          <h2>CourseCraft AI</h2>
          <span>Learning SaaS</span>
        </div>
      </div>
      <nav className="navList">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `navItem ${isActive ? 'active' : ''}`}>
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebarCard">
        <Sparkles size={20} />
        <strong>AI Course Copilot</strong>
        <p>Generate outlines, quizzes and certificate copy from learning goals.</p>
      </div>
    </aside>
  );
}

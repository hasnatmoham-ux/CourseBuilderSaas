import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, BarChart, Bar } from 'recharts';
import PageHeader from '../components/common/PageHeader.jsx';
import StatCard from '../components/common/StatCard.jsx';
import Badge from '../components/common/Badge.jsx';
import { activities, enrollmentData, stats, courses } from '../data/mockData.js';

export default function Dashboard() {
  return (
    <>
      <PageHeader
        eyebrow="Instructor Command Center"
        title="Learning operations dashboard"
        description="Track course growth, quiz performance, learner progress, and certificate activity from one SaaS control center."
        action={<button className="primaryBtn">Generate Course With AI</button>}
      />
      <div className="statsGrid">{stats.map((item) => <StatCard key={item.label} {...item} />)}</div>
      <div className="gridTwo">
        <div className="panel largePanel">
          <div className="panelHeader"><h3>Enrollment & Completion Trend</h3><Badge type="success">Live</Badge></div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={enrollmentData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="enrollments" stroke="#2563eb" fill="#dbeafe" />
              <Area type="monotone" dataKey="completions" stroke="#10b981" fill="#d1fae5" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="panel">
          <div className="panelHeader"><h3>Recent Activity</h3><button className="ghostBtn">View all</button></div>
          <div className="activityList">{activities.map((item) => <div className="activityItem" key={item.time}><div><strong>{item.text}</strong><span>{item.user}</span></div><small>{item.time}</small></div>)}</div>
        </div>
      </div>
      <div className="panel">
        <div className="panelHeader"><h3>Top Courses</h3><button className="ghostBtn">Open Courses</button></div>
        <div className="courseCards">{courses.slice(0, 4).map((course) => <div className="miniCourse" key={course.id}><div className="courseIcon">{course.title.slice(0, 2)}</div><h4>{course.title}</h4><p>{course.students} students</p><div className="progress"><span style={{ width: `${course.completion}%` }} /></div><small>{course.completion}% completion</small></div>)}</div>
      </div>
    </>
  );
}

export const stats = [
  { label: 'Total Courses', value: '18', change: '+12%', tone: 'blue' },
  { label: 'Active Students', value: '1,248', change: '+18%', tone: 'green' },
  { label: 'Completion Rate', value: '74%', change: '+6%', tone: 'purple' },
  { label: 'Certificates Issued', value: '842', change: '+21%', tone: 'orange' }
];

export const courses = [
  { id: 1, title: 'Data Engineering Foundations', category: 'Data', instructor: 'Mohammad Hasnat', lessons: 32, students: 420, completion: 78, status: 'Published', level: 'Intermediate', price: '$149' },
  { id: 2, title: 'React SaaS UI Masterclass', category: 'Frontend', instructor: 'Ayesha Ali', lessons: 28, students: 310, completion: 64, status: 'Published', level: 'Advanced', price: '$129' },
  { id: 3, title: 'Python for Analytics', category: 'Programming', instructor: 'James Miller', lessons: 24, students: 185, completion: 0, status: 'Draft', level: 'Beginner', price: '$99' },
  { id: 4, title: 'AI Automation Bootcamp', category: 'AI', instructor: 'Sarah Khan', lessons: 36, students: 512, completion: 82, status: 'Published', level: 'Intermediate', price: '$199' }
];

export const curriculum = [
  { module: 'Introduction to Data Engineering', lessons: ['What is Data Engineering?', 'Data Pipelines Overview', 'Batch vs Streaming', 'Module 1 Assessment'] },
  { module: 'Data Warehousing', lessons: ['OLTP vs OLAP', 'Star Schema', 'Snowflake and Redshift', 'Warehouse Concepts Quiz'] },
  { module: 'Data Quality & Monitoring', lessons: ['Validation Rules', 'Observability Metrics', 'Incident Response', 'Final Quiz'] }
];

export const students = [
  { name: 'Sarah Khan', email: 'sarah@learnhub.com', courses: 4, progress: 82, score: 88, certificates: 2, status: 'Active' },
  { name: 'James Miller', email: 'james@learnhub.com', courses: 2, progress: 46, score: 71, certificates: 0, status: 'Needs Support' },
  { name: 'Ayesha Ali', email: 'ayesha@learnhub.com', courses: 5, progress: 91, score: 94, certificates: 4, status: 'Active' },
  { name: 'Daniel Smith', email: 'daniel@learnhub.com', courses: 1, progress: 28, score: 65, certificates: 0, status: 'Inactive' }
];

export const certificates = [
  { id: 'CERT-2026-0012', student: 'Sarah Khan', course: 'React SaaS UI Masterclass', issueDate: 'Jun 10, 2026', status: 'Issued' },
  { id: 'CERT-2026-0013', student: 'Ayesha Ali', course: 'Data Engineering Foundations', issueDate: 'Jun 08, 2026', status: 'Issued' },
  { id: 'CERT-2026-0014', student: 'Daniel Smith', course: 'Python for Analytics', issueDate: 'Pending', status: 'Pending' }
];

export const activities = [
  { text: 'Completed React Fundamentals', user: 'Sarah Khan', time: '12 min ago' },
  { text: 'Failed Data Modeling Quiz', user: 'James Miller', time: '28 min ago' },
  { text: 'Certificate issued', user: 'Ayesha Ali', time: '1 hour ago' },
  { text: 'New course published', user: 'Instructor Admin', time: '3 hours ago' }
];

export const enrollmentData = [
  { month: 'Jan', enrollments: 120, completions: 72 },
  { month: 'Feb', enrollments: 180, completions: 99 },
  { month: 'Mar', enrollments: 240, completions: 144 },
  { month: 'Apr', enrollments: 310, completions: 201 },
  { month: 'May', enrollments: 420, completions: 286 },
  { month: 'Jun', enrollments: 510, completions: 377 }
];

export const quizQuestions = [
  {
    id: 1,
    question: 'Which tool is commonly used for workflow orchestration in data engineering?',
    options: ['Apache Airflow', 'Figma', 'Photoshop', 'Notion'],
    answer: 'Apache Airflow'
  },
  {
    id: 2,
    question: 'What does OLAP mainly support?',
    options: ['Transactional writes', 'Analytical queries', 'Image editing', 'DNS routing'],
    answer: 'Analytical queries'
  },
  {
    id: 3,
    question: 'Which schema is widely used in data warehouses?',
    options: ['Star schema', 'CSS schema', 'DOM schema', 'DNS schema'],
    answer: 'Star schema'
  }
];

import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Courses from './pages/Courses.jsx';
import CourseBuilder from './pages/CourseBuilder.jsx';
import QuizBuilder from './pages/QuizBuilder.jsx';
import QuizAttempt from './pages/QuizAttempt.jsx';
import QuizResult from './pages/QuizResult.jsx';
import Students from './pages/Students.jsx';
import Certificates from './pages/Certificates.jsx';
import Analytics from './pages/Analytics.jsx';
import AIAssistant from './pages/AIAssistant.jsx';
import Settings from './pages/Settings.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/builder" element={<CourseBuilder />} />
        <Route path="/quizzes" element={<QuizBuilder />} />
        <Route path="/quiz-attempt" element={<QuizAttempt />} />
        <Route path="/quiz-result" element={<QuizResult />} />
        <Route path="/students" element={<Students />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/ai-assistant" element={<AIAssistant />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}

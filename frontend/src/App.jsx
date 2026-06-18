import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import PerformanceReport from './pages/PerformanceReport';
import UploadTestPaper from './pages/UploadTestPaper';
import Recommendations from './pages/Recommendations';
import Profile from './pages/Profile';
import LearningPath from './pages/LearningPath';
import Auth from './pages/Auth';
import { checkBackendStatus, getLearningData } from './services/api';

const AppLayout = ({ children }) => {
  const [studentName, setStudentName] = useState('');
  const location = useLocation();

  useEffect(() => {
    const fetchName = async () => {
      try {
        const data = await getLearningData();
        if (data && data.student) {
          setStudentName(data.student.name);
        }
      } catch (e) {
        // Handle silently
      }
    };
    if (location.pathname !== '/login') {
      fetchName();
    }
  }, [location.pathname]);

  if (location.pathname === '/login') {
    return children;
  }

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300 overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-64 overflow-hidden relative">
        <Header studentName={studentName} />
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto pb-12">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

function App() {
  useEffect(() => {
    // Initial health check to set fallback mode if needed
    checkBackendStatus();
  }, []);

  return (
    <Router>
      <AppLayout>
        <Routes>
          <Route path="/login" element={<Auth />} />
          <Route path="/" element={<Dashboard />} />
          <Route path="/performance" element={<PerformanceReport />} />
          <Route path="/upload-test" element={<UploadTestPaper />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/learning-path" element={<LearningPath />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppLayout>
    </Router>
  );
}

export default App;

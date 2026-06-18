import React, { useState, useEffect } from 'react';
import { Target, Activity, BookOpen, Clock, CheckCircle2, TrendingUp } from 'lucide-react';
import { getLearningData } from '../services/api';
import { useLiveSimulation } from '../hooks/useLiveSimulation';
import StatCard from '../components/StatCard';
import AlertSystemCard from '../components/AlertSystemCard';
import AiStudyPlanCard from '../components/AiStudyPlanCard';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSimulating, setIsSimulating] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getLearningData();
        setData(result);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Hook handles live data updates when simulation is active
  useLiveSimulation(data, setData, isSimulating);

  if (loading || !data) {
    return (
      <div className="flex items-center justify-center h-full min-h-[60vh]">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
          <p className="mt-4 text-slate-500 font-medium">Loading intelligence data...</p>
        </div>
      </div>
    );
  }

  const { dashboard, progress, study_plan } = data;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Learning Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Here is your current progress and AI analysis.</p>
        </div>

        {/* Live Simulation Toggle */}
        <div className="flex items-center gap-3 bg-white dark:bg-slate-800 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center gap-2">
            <Activity size={18} className={isSimulating ? 'text-primary-500 animate-pulse' : 'text-slate-400'} />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Live AI Tracking</span>
          </div>
          <button 
            onClick={() => setIsSimulating(!isSimulating)}
            className={`w-12 h-6 rounded-full transition-colors relative ${isSimulating ? 'bg-primary-500' : 'bg-slate-300 dark:bg-slate-600'}`}
          >
            <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${isSimulating ? 'left-7' : 'left-1'}`}></div>
          </button>
        </div>
      </div>

      <AlertSystemCard dashboardData={dashboard} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Learning Score" 
          value={`${dashboard.learning_score}%`} 
          subtitle={dashboard.ai_status} 
          icon={Target} 
          colorClass="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
          trend={+2}
        />
        <StatCard 
          title="Attendance" 
          value={`${dashboard.attendance_percentage}%`} 
          subtitle="Consistent" 
          icon={Clock} 
          colorClass="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"
        />
        <StatCard 
          title="Topic Completion" 
          value={`${progress.topic_completion}%`} 
          subtitle={`${dashboard.completed_topics} Topics Done`} 
          icon={CheckCircle2} 
          colorClass="bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"
          trend={+5}
        />
        <StatCard 
          title="Consistency" 
          value={`${progress.study_consistency}%`} 
          subtitle="Weekly Average" 
          icon={TrendingUp} 
          colorClass="bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <BookOpen className="text-primary-500" size={20} />
              Upcoming Tasks
            </h3>
            <button className="text-sm font-medium text-primary-600 hover:text-primary-700">View All</button>
          </div>
          <div className="space-y-4">
            {dashboard.upcoming_tasks?.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary-500"></div>
                  <span className="font-medium text-slate-700 dark:text-slate-200">{task.task}</span>
                </div>
                <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">{task.due}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="lg:col-span-1">
          <AiStudyPlanCard studyPlan={study_plan} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

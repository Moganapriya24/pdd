import React from 'react';
import { Calendar, CheckCircle, Clock, Circle } from 'lucide-react';

const AiStudyPlanCard = ({ studyPlan }) => {
  if (!studyPlan || studyPlan.length === 0) return null;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <Calendar className="text-primary-500" size={20} />
          AI-Generated Study Plan
        </h3>
        <span className="text-xs font-medium bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 px-2 py-1 rounded-full">
          This Week
        </span>
      </div>

      <div className="space-y-4">
        {studyPlan.map((item, index) => {
          let StatusIcon = Circle;
          let statusColors = 'text-slate-300 dark:text-slate-600';
          let textStyling = 'text-slate-600 dark:text-slate-400';

          if (item.status === 'Completed') {
            StatusIcon = CheckCircle;
            statusColors = 'text-emerald-500';
            textStyling = 'text-emerald-700 dark:text-emerald-400 line-through opacity-70';
          } else if (item.status === 'In Progress') {
            StatusIcon = Clock;
            statusColors = 'text-amber-500 animate-pulse';
            textStyling = 'text-slate-800 dark:text-slate-200 font-semibold';
          }

          return (
            <div key={index} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-600 cursor-default">
              <div className={`${statusColors} shrink-0`}>
                <StatusIcon size={20} />
              </div>
              <div className="flex-1">
                <p className={`text-sm ${textStyling}`}>{item.topic}</p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{item.day}</p>
              </div>
              <div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  item.status === 'Completed' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' :
                  item.status === 'In Progress' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400' :
                  'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                }`}>
                  {item.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AiStudyPlanCard;

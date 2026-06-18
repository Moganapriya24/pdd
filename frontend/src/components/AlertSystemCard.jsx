import React from 'react';
import { AlertTriangle, AlertCircle, Info } from 'lucide-react';

const AlertSystemCard = ({ dashboardData }) => {
  if (!dashboardData) return null;

  const { weak_areas, weak_subject_count, completed_topics } = dashboardData;

  const alerts = [];

  // Low Marks / Weak Subject Alert
  if (weak_subject_count > 0 && weak_areas && weak_areas.length > 0) {
    alerts.push({
      id: 1,
      type: 'danger',
      icon: AlertTriangle,
      message: `Focus needed in ${weak_areas[0]}`,
      description: 'Your recent assessments show lower performance in this area.',
    });

    if (weak_areas.length > 1) {
      alerts.push({
        id: 2,
        type: 'warning',
        icon: AlertCircle,
        message: `Improve ${weak_areas[1]} concepts`,
        description: 'Consider reviewing the recommended video materials.',
      });
    }
  }

  // Revision Alert
  if (completed_topics > 30 && completed_topics % 10 === 0) {
    alerts.push({
      id: 3,
      type: 'info',
      icon: Info,
      message: `Revision required before exam`,
      description: `You have completed ${completed_topics} topics. Time for a quick recap!`,
    });
  }

  if (alerts.length === 0) {
    return (
      <div className="bg-emerald-50 dark:bg-emerald-900/20 p-6 rounded-2xl border border-emerald-100 dark:border-emerald-800 flex items-center gap-4">
        <div className="p-3 bg-emerald-100 dark:bg-emerald-800 text-emerald-600 dark:text-emerald-300 rounded-full">
          <Info size={24} />
        </div>
        <div>
          <h4 className="text-emerald-800 dark:text-emerald-200 font-semibold">All Good!</h4>
          <p className="text-sm text-emerald-600 dark:text-emerald-400">You are on track with no current warnings.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {alerts.map((alert) => {
        const Icon = alert.icon;
        let bgColors = '';
        let iconColors = '';
        let textColors = '';

        if (alert.type === 'danger') {
          bgColors = 'bg-red-50 dark:bg-red-900/20 border-red-100 dark:border-red-800';
          iconColors = 'bg-red-100 dark:bg-red-800 text-red-600 dark:text-red-300';
          textColors = 'text-red-800 dark:text-red-200';
        } else if (alert.type === 'warning') {
          bgColors = 'bg-amber-50 dark:bg-amber-900/20 border-amber-100 dark:border-amber-800';
          iconColors = 'bg-amber-100 dark:bg-amber-800 text-amber-600 dark:text-amber-300';
          textColors = 'text-amber-800 dark:text-amber-200';
        } else {
          bgColors = 'bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800';
          iconColors = 'bg-blue-100 dark:bg-blue-800 text-blue-600 dark:text-blue-300';
          textColors = 'text-blue-800 dark:text-blue-200';
        }

        return (
          <div key={alert.id} className={`${bgColors} border p-4 rounded-xl flex items-start gap-4 transition-all duration-300 hover:shadow-md`}>
            <div className={`p-2 rounded-full ${iconColors} shrink-0`}>
              <Icon size={20} />
            </div>
            <div>
              <h4 className={`font-semibold ${textColors}`}>{alert.message}</h4>
              <p className={`text-sm mt-1 opacity-80 ${textColors}`}>{alert.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AlertSystemCard;

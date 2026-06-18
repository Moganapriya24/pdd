import React from 'react';

const StatCard = ({ title, value, subtitle, icon: Icon, colorClass, trend }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-slate-800 dark:text-slate-100">{value}</h3>
          
          {subtitle && (
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              {subtitle}
            </p>
          )}
          
          {trend && (
            <p className={`text-sm mt-2 font-medium flex items-center gap-1 ${trend > 0 ? 'text-emerald-500' : trend < 0 ? 'text-red-500' : 'text-slate-500'}`}>
              {trend > 0 ? '↑' : trend < 0 ? '↓' : '-'} {Math.abs(trend)}% from last week
            </p>
          )}
        </div>
        
        <div className={`p-3 rounded-xl ${colorClass}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;

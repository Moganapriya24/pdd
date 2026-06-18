import React from 'react';
import { Map, Flag, CheckCircle2, Lock } from 'lucide-react';

const LearningPath = () => {
  const milestones = [
    { id: 1, title: 'Basics of AI', status: 'completed', description: 'Introduction to Artificial Intelligence and its subfields.' },
    { id: 2, title: 'Python for Data Science', status: 'completed', description: 'NumPy, Pandas, and basic data manipulation.' },
    { id: 3, title: 'Machine Learning Fundamentals', status: 'completed', description: 'Supervised vs Unsupervised learning, regression, and classification.' },
    { id: 4, title: 'Natural Language Processing', status: 'current', description: 'Text preprocessing, tokenization, and vectorization techniques.' },
    { id: 5, title: 'Deep Learning & Neural Networks', status: 'locked', description: 'Multilayer perceptrons, backpropagation, and activation functions.' },
    { id: 6, title: 'Advanced Transformers & LLMs', status: 'locked', description: 'Attention mechanisms, BERT, GPT models, and fine-tuning.' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Learning Path</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Your journey to mastering AI and NLP.</p>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-700">
        <div className="relative">
          {/* Vertical tracking line */}
          <div className="absolute left-[27px] top-4 bottom-4 w-1 bg-slate-100 dark:bg-slate-700 rounded-full"></div>
          <div className="absolute left-[27px] top-4 h-1/2 w-1 bg-primary-500 rounded-full"></div>

          <div className="space-y-8 relative z-10">
            {milestones.map((milestone) => (
              <div key={milestone.id} className="flex gap-6 items-start">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 border-4 border-white dark:border-slate-800 z-10 ${
                  milestone.status === 'completed' ? 'bg-emerald-500 text-white' :
                  milestone.status === 'current' ? 'bg-primary-500 text-white ring-4 ring-primary-100 dark:ring-primary-900/50' :
                  'bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500'
                }`}>
                  {milestone.status === 'completed' && <CheckCircle2 size={24} />}
                  {milestone.status === 'current' && <Flag size={24} />}
                  {milestone.status === 'locked' && <Lock size={24} />}
                </div>
                
                <div className={`pt-2 ${milestone.status === 'locked' ? 'opacity-50' : ''}`}>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className={`text-lg font-bold ${milestone.status === 'current' ? 'text-primary-600 dark:text-primary-400' : 'text-slate-800 dark:text-slate-100'}`}>
                      {milestone.title}
                    </h3>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      milestone.status === 'completed' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' :
                      milestone.status === 'current' ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400' :
                      'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                    }`}>
                      {milestone.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningPath;

import React, { useState, useEffect } from 'react';
import { Lightbulb, PlayCircle, BookOpen, PenTool, Target } from 'lucide-react';
import { getRecommendations } from '../services/api';

const Recommendations = () => {
  const [recs, setRecs] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getRecommendations();
        setRecs(data);
      } catch (error) {
        console.error("Failed to fetch recommendations", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading || !recs) {
    return (
      <div className="flex items-center justify-center h-full min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Intelligent Recommendations</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Curated study materials based on your AI assessment performance.</p>
      </div>

      <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-3xl p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Lightbulb size={120} />
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-medium mb-4">
            <Target size={16} /> Current Focus Topic
          </div>
          <h2 className="text-3xl font-bold mb-2">{recs.focus_topic}</h2>
          <p className="text-primary-100 text-lg">Master this topic to significantly improve your overall AI and NLP understanding. Below are hand-picked resources to help you excel.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Video Recommendation */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow group cursor-pointer">
          <div className="w-14 h-14 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <PlayCircle size={28} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2 line-clamp-2">{recs.video}</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Expert video lecture explaining the core concepts visually.</p>
          <button className="text-red-500 font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
            Watch Now <span aria-hidden="true">&rarr;</span>
          </button>
        </div>

        {/* Notes Recommendation */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow group cursor-pointer">
          <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/20 text-blue-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <BookOpen size={28} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2 line-clamp-2">{recs.notes}</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Comprehensive study notes and reference guides.</p>
          <button className="text-blue-500 font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
            Read Notes <span aria-hidden="true">&rarr;</span>
          </button>
        </div>

        {/* Practice Recommendation */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow group cursor-pointer">
          <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <PenTool size={28} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2 line-clamp-2">{recs.practice}</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Interactive lab exercises to test your practical knowledge.</p>
          <button className="text-emerald-500 font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
            Start Practice <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Recommendations;

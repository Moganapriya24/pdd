import { useEffect, useRef } from 'react';

export const useLiveSimulation = (learningData, setLearningData, isActive) => {
  const dataRef = useRef(learningData);
  dataRef.current = learningData;

  useEffect(() => {
    if (!isActive || !learningData) return;

    const intervalId = setInterval(() => {
      const current = dataRef.current;
      if (!current) return;

      // Generate a small fluctuation in learning score (-1, 0, or +2 points)
      const scoreChange = Math.floor(Math.random() * 4) - 1; // -1 to +2
      const nextScore = Math.max(40, Math.min(100, current.dashboard.learning_score + scoreChange));

      // Fluctuations in topic completion (+1% or 0%)
      const progressChange = Math.random() > 0.6 ? 1 : 0;
      const nextCompletion = Math.min(100, current.progress.topic_completion + progressChange);
      
      // Update attendance occasionally
      const nextAttendance = Math.max(85, Math.min(99, current.dashboard.attendance_percentage + (Math.random() > 0.85 ? (Math.random() > 0.5 ? 1 : -1) : 0)));

      // Simulate consistency progress
      const nextConsistency = Math.max(50, Math.min(100, current.progress.study_consistency + (Math.random() > 0.8 ? 2 : 0)));

      // Randomly change/complete a study plan status or simulate work
      let nextStudyPlan = [...current.study_plan];
      if (Math.random() > 0.7) {
        const inProgressIdx = nextStudyPlan.findIndex(p => p.status === 'In Progress');
        if (inProgressIdx !== -1) {
          nextStudyPlan[inProgressIdx] = { ...nextStudyPlan[inProgressIdx], status: 'Completed' };
          const pendingIdx = nextStudyPlan.findIndex(p => p.status === 'Pending');
          if (pendingIdx !== -1) {
            nextStudyPlan[pendingIdx] = { ...nextStudyPlan[pendingIdx], status: 'In Progress' };
          }
        }
      }

      // Dynamic AI recommendation updates based on new scores
      let nextRecs = { ...current.recommendations };
      if (scoreChange !== 0) {
        if (nextScore >= 90) {
          nextRecs = {
            video: "Transformers & Attention Mechanism Deep Dive",
            notes: "Advanced Sequence-to-Sequence Modeling Notes",
            practice: "NLP Sentiment Classifier Lab",
            focus_topic: "Attention Mechanism"
          };
        } else if (nextScore >= 75) {
          nextRecs = {
            video: "NLP Basics and Tokenization Tutorial",
            notes: "Text Preprocessing & Stop Words Reference Guide",
            practice: "10 Key Quiz Questions on Text Vectorization",
            focus_topic: "Feature Extraction & Tf-Idf"
          };
        } else {
          nextRecs = {
            video: "Introduction to Natural Language Processing",
            notes: "Basic Linguistics & Python Strings Guide",
            practice: "Linguistic Grammar Rules & POS Tagging Exercise",
            focus_topic: "Basic Tokenization"
          };
        }
      }

      // Update the chart performance over time for the current week
      let nextPerformanceOverTime = [...current.charts.performance_over_time];
      if (nextPerformanceOverTime.length > 0) {
        const lastIdx = nextPerformanceOverTime.length - 1;
        nextPerformanceOverTime[lastIdx] = {
          ...nextPerformanceOverTime[lastIdx],
          score: nextScore
        };
      }

      // Push a new mock history data point occasionally
      let nextLearningTrends = [...current.charts.learning_trends];
      if (Math.random() > 0.9 && nextLearningTrends.length > 0) {
        const lastTrend = nextLearningTrends[nextLearningTrends.length - 1];
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const nextMonthIdx = (months.indexOf(lastTrend.month) + 1) % 12;
        nextLearningTrends.push({
          month: months[nextMonthIdx],
          progress: nextCompletion
        });
        if (nextLearningTrends.length > 6) {
          nextLearningTrends.shift();
        }
      }

      setLearningData({
        ...current,
        dashboard: {
          ...current.dashboard,
          learning_score: nextScore,
          completed_topics: current.dashboard.completed_topics + (progressChange ? 1 : 0),
          completed_lessons: current.dashboard.completed_topics + (progressChange ? 1 : 0),
          attendance_percentage: nextAttendance
        },
        progress: {
          ...current.progress,
          topic_completion: nextCompletion,
          study_consistency: nextConsistency
        },
        study_plan: nextStudyPlan,
        recommendations: nextRecs,
        charts: {
          ...current.charts,
          performance_over_time: nextPerformanceOverTime,
          learning_trends: nextLearningTrends
        }
      });
    }, 4000);

    return () => clearInterval(intervalId);
  }, [isActive, setLearningData, learningData]);
};

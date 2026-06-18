import React, { useState } from 'react';
import { Upload, FileText, CheckCircle2, File, BrainCircuit } from 'lucide-react';
import { submitAssessment } from '../services/api';

const UploadTestPaper = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setAnalysis(null);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);

    try {
      // Simulate reading file and extracting text for NLP
      const mockExtractedText = "Natural language processing helps personalize learning by analyzing student feedback and adapting curriculum.";
      
      const response = await submitAssessment(mockExtractedText);
      
      // Artificial delay for UI effect
      setTimeout(() => {
        setAnalysis(response.nlp_analysis);
        setLoading(false);
      }, 1500);

    } catch (err) {
      setError("Failed to analyze the document. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Upload Test Paper</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Upload your answer sheet for instant AI evaluation.</p>
      </div>

      <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
        <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-2xl p-10 bg-slate-50 dark:bg-slate-800/50 transition-colors hover:bg-slate-100 dark:hover:bg-slate-700/50">
          <div className="p-4 bg-primary-100 dark:bg-primary-900/30 text-primary-500 rounded-full mb-4">
            <Upload size={32} />
          </div>
          <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200 mb-2">Select a file to upload</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 text-center max-w-md">
            Drag and drop your PDF, DOCX, or Image file here, or click to browse from your computer.
          </p>
          
          <input 
            type="file" 
            id="file-upload" 
            className="hidden" 
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
          />
          <label 
            htmlFor="file-upload" 
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-xl font-medium cursor-pointer transition-colors"
          >
            Browse Files
          </label>
        </div>

        {file && (
          <div className="mt-6 flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
                <File size={20} />
              </div>
              <div>
                <p className="font-medium text-slate-700 dark:text-slate-200">{file.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{(file.size / 1024).toFixed(2)} KB</p>
              </div>
            </div>
            
            {!analysis && !loading && (
              <button 
                onClick={handleUpload}
                className="flex items-center gap-2 bg-slate-800 dark:bg-slate-100 hover:bg-slate-700 dark:hover:bg-white text-white dark:text-slate-900 px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
              >
                <BrainCircuit size={18} />
                Analyze with AI
              </button>
            )}
            
            {loading && (
              <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400 font-medium">
                <div className="w-5 h-5 border-2 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
                Analyzing...
              </div>
            )}

            {analysis && (
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-medium">
                <CheckCircle2 size={20} />
                Analysis Complete
              </div>
            )}
          </div>
        )}

        {error && (
          <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl border border-red-100 dark:border-red-800">
            {error}
          </div>
        )}
      </div>

      {analysis && (
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg">
              <FileText size={24} />
            </div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">AI Evaluation Report</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-700">
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Accuracy Score</p>
              <p className="text-3xl font-bold text-slate-800 dark:text-slate-100">{analysis.accuracy}%</p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-700">
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Concept Grasp</p>
              <p className="text-xl font-bold text-slate-800 dark:text-slate-100 mt-1">{analysis.concept_score}</p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-700">
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Grammar & Syntax</p>
              <p className="text-3xl font-bold text-slate-800 dark:text-slate-100">{analysis.grammar}%</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-3">Extracted Keywords</h4>
              <div className="flex flex-wrap gap-2">
                {analysis.keywords?.map((kw, i) => (
                  <span key={i} className="px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-lg text-sm border border-blue-100 dark:border-blue-800">
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-800 rounded-2xl">
                <h4 className="font-semibold text-emerald-800 dark:text-emerald-300 mb-2">Strong Topics</h4>
                <ul className="list-disc list-inside text-sm text-emerald-700 dark:text-emerald-400 space-y-1">
                  <li>Natural Language Processing</li>
                  <li>Basic Concepts</li>
                </ul>
              </div>
              <div className="p-5 bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800 rounded-2xl">
                <h4 className="font-semibold text-amber-800 dark:text-amber-300 mb-2">Areas to Improve</h4>
                <ul className="list-disc list-inside text-sm text-amber-700 dark:text-amber-400 space-y-1">
                  <li>Feature Extraction Details</li>
                  <li>Advanced Topic Modeling</li>
                </ul>
              </div>
            </div>

            <div className="p-5 bg-slate-50 dark:bg-slate-700/30 rounded-2xl border border-slate-200 dark:border-slate-600">
              <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Suggested Improvement Plan</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Your answer shows a solid understanding of basic NLP concepts. To reach the next level, focus on understanding how feature extraction algorithms (like TF-IDF or Word Embeddings) translate text into mathematical vectors. Check your personalized recommendations for specific videos and lab exercises.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadTestPaper;

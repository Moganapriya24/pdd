import React, { useState, useEffect } from 'react';
import { User, Mail, GraduationCap, Award, CheckCircle2, Target } from 'lucide-react';
import { getLearningData, updateProfile } from '../services/api';

const Profile = () => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getLearningData();
        setStudent(data.student);
        setFormData(data.student);
      } catch (error) {
        console.error("Failed to fetch profile", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await updateProfile({
        ...formData,
        skills: typeof formData.skills === 'string' ? formData.skills.split(',').map(s => s.trim()) : formData.skills
      });
      setStudent(response.student || formData);
      setIsEditing(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      console.error("Failed to update profile", error);
    }
  };

  if (loading || !student) {
    return (
      <div className="flex items-center justify-center h-full min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Student Profile</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your academic details and goals.</p>
        </div>
        {!isEditing && (
          <button 
            onClick={() => setIsEditing(true)}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 px-4 py-2 rounded-xl font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm"
          >
            Edit Profile
          </button>
        )}
      </div>

      {saveSuccess && (
        <div className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 p-4 rounded-xl flex items-center gap-2 border border-emerald-100 dark:border-emerald-800">
          <CheckCircle2 size={20} />
          <span>Profile updated successfully!</span>
        </div>
      )}

      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-primary-500 to-primary-700"></div>
        <div className="px-8 pb-8 relative">
          <div className="w-24 h-24 rounded-full bg-white dark:bg-slate-800 p-1 absolute -top-12 border border-slate-200 dark:border-slate-700">
            <div className="w-full h-full bg-primary-100 dark:bg-primary-900/50 rounded-full flex items-center justify-center text-3xl font-bold text-primary-600 dark:text-primary-400">
              {student.name.charAt(0)}
            </div>
          </div>
          
          <div className="mt-14 mb-8">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{student.name}</h2>
            <p className="text-primary-600 dark:text-primary-400 font-medium flex items-center gap-2 mt-1">
              <Award size={18} /> {student.rank} • {student.learning_level}
            </p>
          </div>

          {!isEditing ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-1 flex items-center gap-2"><Mail size={16}/> Email Address</p>
                  <p className="font-medium text-slate-800 dark:text-slate-200">{student.email}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-1 flex items-center gap-2"><GraduationCap size={16}/> Course</p>
                  <p className="font-medium text-slate-800 dark:text-slate-200">{student.course}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-1 flex items-center gap-2"><Target size={16}/> Learning Goal</p>
                  <p className="font-medium text-slate-800 dark:text-slate-200">{student.goal}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">Skills</p>
                <div className="flex flex-wrap gap-2">
                  {student.skills?.map((skill, index) => (
                    <span key={index} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 rounded-lg text-sm border border-slate-200 dark:border-slate-600">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Full Name</label>
                  <input type="text" name="name" value={formData.name || ''} onChange={handleChange} className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-slate-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email Address</label>
                  <input type="email" name="email" value={formData.email || ''} onChange={handleChange} className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-slate-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Course / Department</label>
                  <input type="text" name="course" value={formData.course || ''} onChange={handleChange} className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-slate-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Learning Goal</label>
                  <input type="text" name="goal" value={formData.goal || ''} onChange={handleChange} className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-slate-800 dark:text-slate-200" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Skills (comma separated)</label>
                  <input type="text" name="skills" value={typeof formData.skills === 'string' ? formData.skills : formData.skills?.join(', ') || ''} onChange={handleChange} className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-slate-800 dark:text-slate-200" />
                </div>
              </div>
              <div className="flex gap-3 justify-end pt-4 border-t border-slate-100 dark:border-slate-700">
                <button type="button" onClick={() => { setIsEditing(false); setFormData(student); }} className="px-5 py-2 text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-medium transition-colors">Save Changes</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;

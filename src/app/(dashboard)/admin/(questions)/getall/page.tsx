'use client';
import { useState, useEffect, useCallback } from 'react';
import { Problem } from '@/types';
// Framer motion adds that "pro" feel you liked earlier
import { motion, AnimatePresence } from 'framer-motion'; 

// ... interfaces remain same

export default function ProblemsPage() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [category, setCategory] = useState(''); // Default to empty string for "All"
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchProblems = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      // Only append if there is a value
      if (category) params.append('category', category);
      if (topic) params.append('topic', topic);
      
      const res = await fetch(`/api/problems?${params.toString()}`);
      const data = await res.json();
      
      if (data.success) {
        setProblems(data.problems);
      }
    } catch (error) {
      console.error('Failed to fetch problems:', error);
    } finally {
      setLoading(false);
    }
  }, [category, topic]); // Fetches whenever these change

  useEffect(() => {
    fetchProblems();
  }, [fetchProblems]);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header - Matching your Violet Theme */}
        <div className="mb-12">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">
            Practice <span className="text-violet-600">LeetCode</span>
          </h1>
          <p className="text-slate-500 font-medium">Master data structures and algorithms.</p>
        </div>

        {/* Filters Card */}
        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-200 mb-10 flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2 ml-2">Category</label>
            <select 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-violet-500 outline-none transition-all"
            >
              <option value="">All Categories</option>
              <option value="array">Array</option>
              <option value="string">String</option>
              <option value="tree">Tree</option>
            </select>
          </div>

          <div className="flex-1 min-w-[200px]">
            <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2 ml-2">Topic</label>
            <select 
              value={topic} 
              onChange={(e) => setTopic(e.target.value)}
              className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-violet-500 outline-none transition-all"
            >
              <option value="">All Topics</option>
              <option value="two pointer">Two Pointer</option>
              <option value="stack">Stack</option>
            </select>
          </div>

          <button
            onClick={fetchProblems}
            className="bg-violet-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-violet-700 transition-all flex items-center gap-2 shadow-lg shadow-violet-100"
          >
            {loading ? 'Updating...' : `Refresh List`}
          </button>
        </div>

        {/* Problems List */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-50">
            {[1, 2, 3].map(i => <div key={i} className="h-48 bg-slate-200 animate-pulse rounded-[2rem]" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {problems.map((problem) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  key={problem._id} 
                  className="group bg-white p-6 rounded-[2rem] border border-slate-100 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-50 transition-all cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-lg ${
                      problem.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-600' :
                      problem.difficulty === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'
                    }`}>
                      {problem.difficulty}
                    </span>
                    <span className="text-slate-300 group-hover:text-violet-500 transition-colors">
                      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-800 mb-4 line-clamp-2">{problem.problem}</h3>
                  <div className="flex gap-2">
                    <span className="text-[10px] font-bold px-2 py-1 bg-slate-100 text-slate-500 rounded-md italic">#{problem.category}</span>
                    <span className="text-[10px] font-bold px-2 py-1 bg-slate-100 text-slate-500 rounded-md italic">#{problem.topic}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
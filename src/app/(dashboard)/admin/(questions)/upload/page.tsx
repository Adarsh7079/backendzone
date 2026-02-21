'use client';
import { useState, useRef } from 'react';
import axios from 'axios';

export default function UploadPage() {
  const [category, setCategory] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadPhase, setUploadPhase] = useState<'idle' | 'uploading' | 'processing'>('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setMessage('Please select an Excel file');
      return;
    }

    setLoading(true);
    setMessage('');
    setUploadProgress(5);
    setUploadPhase('uploading');

    const formData = new FormData();
    formData.append('file', file);
    if (category) {
      formData.append('category', category);
    }
    const uploadStartedAt = Date.now();

    try {
      const res = await axios.post('/api/problems', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        withCredentials: true,
        onUploadProgress: (event) => {
          if (!event.total) {
            setUploadPhase('uploading');
            setUploadProgress((prev) => (prev < 90 ? prev + 5 : prev));
            return;
          }

          const percent = Math.round((event.loaded * 100) / event.total);
          if (percent >= 100) {
            setUploadPhase('processing');
            setUploadProgress(100);
            return;
          }

          setUploadPhase('uploading');
          setUploadProgress(Math.max(percent, 5));
        },
      });
      const result = res.data;
      
      if (result.success) {
        setUploadPhase('processing');
        setUploadProgress(100);
        const uploadedCategory = result.category || 'mixed categories';
        setMessage(`✅ ${result.count} problems uploaded to "${uploadedCategory}"!`);
        setFile(null);
        setCategory('');
        if (fileInputRef.current) fileInputRef.current.value = '';
      } else {
        setMessage(`❌ ${result.error || 'Upload failed'}`);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorMessage = error.response?.data?.error || error.message || 'Upload failed';
        setMessage(`❌ ${errorMessage}`);
      } else {
        console.error('Upload error:', error);
        setMessage('❌ Network error - check console');
      }
    } finally {
      const elapsed = Date.now() - uploadStartedAt;
      if (elapsed < 800) {
        await new Promise((resolve) => setTimeout(resolve, 800 - elapsed));
      }
      setLoading(false);
      setUploadPhase('idle');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Upload LeetCode Problems
          </h1>
          <p className="text-xl text-gray-600">Excel → Database in one click</p>
        </div>

        <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-8 border border-white/50">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* ✅ FIXED: Updated categories to match your backend */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                📁 Default Category (optional fallback)
              </label>
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-400 transition-all duration-200 text-lg"
              >
                <option value="">Choose category...</option>
                <option value="dsa">DSA</option>
                <option value="system-design">System Design</option>
                <option value="oops">OOPS</option>
                <option value="sql">SQL</option>
                <option value="cn">Computer Networks</option>
                <option value="os">Operating Systems</option>
                <option value="dbms">DBMS</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                📊 Excel File (5th column can be category)
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors">
                <input 
                  ref={fileInputRef}
                  type="file" 
                  accept=".xlsx,.xls"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="hidden"
                  required
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={loading}
                  className="text-gray-500 hover:text-blue-600 font-medium py-2 px-4 border border-gray-300 rounded-lg hover:bg-blue-50 transition-all disabled:opacity-50"
                >
                  {file ? `✅ ${file.name}` : 'Choose Excel file...'}
                </button>
                <p className="text-xs text-gray-500 mt-2">
                  problem | problem practice | difficulty | topic | category (optional)
                </p>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={!file || loading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-6 px-8 rounded-2xl text-lg font-semibold shadow-xl hover:from-blue-700 hover:to-purple-700 transform hover:-translate-y-1 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading
                ? uploadPhase === 'processing'
                  ? '⏳ Processing file...'
                  : `⏳ Uploading... ${uploadProgress}%`
                : `🚀 Upload${category ? ` (${category})` : ''}`}
            </button>
            {loading ? (
              <div className="space-y-2">
                <div className="h-2 w-full rounded-full bg-gray-200 overflow-hidden">
                  <div
                    className="h-full bg-blue-600 transition-all duration-200"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                <p className="text-xs text-gray-700 font-medium text-right">
                  {uploadPhase === 'processing' ? 'Upload complete, saving to database...' : `${uploadProgress}% uploaded`}
                </p>
              </div>
            ) : null}
          </form>

          {message && (
            <div className={`mt-8 p-6 rounded-2xl text-white text-center font-semibold ${
              message.includes('✅') 
                ? 'bg-green-500 shadow-green-300 animate-pulse' 
                : 'bg-red-500 shadow-red-300'
            }`}>
              {message}
            </div>
          )}

          <div className="mt-8 p-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl border border-yellow-200">
            <h3 className="font-bold text-lg mb-2">📋 Excel Format:</h3>
            <div className="bg-white rounded-lg p-4">
              <code>| Two Sum | https://leetcode.com/problems/two-sum/ | Easy | array | dsa |</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

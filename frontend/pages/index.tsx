import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { Zap } from 'lucide-react';
import Navbar from '@/components/Navbar';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

const RECENT_OPTIONS = [
  { label: 'Backend Python Developer – Tech Corp (Feb 1, 2026)', value: 'We are looking for a Backend Python Developer with 3+ years of experience in Python, Django or FastAPI, PostgreSQL, and REST API design. You will build scalable services for our platform.' },
  { label: 'Full Stack Engineer – StartupXYZ (Jan 28, 2026)', value: 'Seeking a Full Stack Engineer with expertise in React, Node.js, TypeScript, and cloud deployment (AWS/GCP). Experience with microservices architecture is a plus.' },
  { label: 'Senior Software Engineer – BigTech Inc (Jan 25, 2026)', value: 'Senior Software Engineer role requiring 7+ years experience. Must have deep knowledge of distributed systems, Kafka, Kubernetes, and leading engineering teams.' },
];

export default function Dashboard() {
  const router = useRouter();
  const [jd, setJd] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!jd.trim()) {
      setError('Please paste a job description.');
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/api/query`, {
        job_description: jd.trim(),
        experience_level: 'mid',
      });

      sessionStorage.setItem('queryResults', JSON.stringify(res.data));
      sessionStorage.setItem('jobDescription', jd.trim());
      router.push('/results');
    } catch (err: any) {
      console.error('API Error:', err);
      setError(err.response?.data?.detail || 'Failed to connect to backend. Make sure backend is running on port 8000.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Illustration */}
          <div className="hidden lg:flex lg:col-span-3 flex-col items-center justify-center">
            <div className="text-center space-y-4 animate-float">
              {/* Lightbulb Illustration */}
              <div className="relative inline-block">
                <div className="absolute -top-2 -left-2 w-3 h-3 bg-yellow-300 rounded-full animate-ping"></div>
                <div className="absolute -top-1 -right-2 w-2 h-2 bg-yellow-200 rounded-full animate-pulse"></div>
                <div className="absolute -bottom-1 -left-3 w-2 h-2 bg-yellow-200 rounded-full animate-pulse delay-75"></div>
                <svg className="w-32 h-32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Lightbulb rays */}
                  <path d="M50 10 L50 5 M35 15 L30 10 M65 15 L70 10 M20 30 L15 25 M80 30 L85 25" 
                        stroke="#FCD34D" strokeWidth="2" strokeLinecap="round"/>
                  {/* Bulb */}
                  <circle cx="50" cy="45" r="20" fill="#FDE68A" stroke="#F59E0B" strokeWidth="2"/>
                  <circle cx="50" cy="45" r="15" fill="#FEF3C7"/>
                  {/* Base */}
                  <rect x="42" y="62" width="16" height="8" rx="2" fill="#9CA3AF"/>
                  <rect x="44" y="70" width="12" height="4" rx="1" fill="#6B7280"/>
                </svg>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900">
                Unlock Your<br/>Dream Job!
              </h3>
              <p className="text-sm text-gray-600 max-w-xs">
                Paste your job description<br/>
                to see real questions<br/>
                asked in past interviews.
              </p>
            </div>
          </div>

          {/* Center Form */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Upload Job Description</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-orange-600 mb-3">
                    Paste Job Description
                  </label>
                  <textarea
                    value={jd}
                    onChange={e => { setJd(e.target.value); setError(''); }}
                    placeholder="Paste the job description here..."
                    rows={10}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm
                               focus:outline-none focus:ring-2 focus:ring-orange-500
                               focus:border-transparent resize-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-orange-600 mb-3">
                    Select from Recent
                  </label>
                  <select
                    onChange={e => e.target.value && setJd(e.target.value)}
                    defaultValue=""
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm
                               text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500
                               focus:border-transparent bg-white transition-all"
                  >
                    <option value="" disabled>Select a recent job description...</option>
                    {RECENT_OPTIONS.map(o => (
                      <option key={o.label} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </div>

                {error && (
                  <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-start gap-2">
                    <span className="text-red-500">⚠</span>
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl
                              font-bold text-white text-base transition-all transform
                              ${loading 
                                ? 'bg-orange-400 cursor-not-allowed' 
                                : 'bg-orange-600 hover:bg-orange-700 hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl'
                              }`}
                >
                  {loading ? (
                    <>
                      <svg className="spinner w-5 h-5 border-2 border-white border-t-transparent rounded-full" viewBox="0 0 24 24" />
                      Generating Questions...
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5" fill="currentColor" />
                      Generate Interview Questions
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="hidden lg:flex lg:col-span-3 flex-col items-center justify-center">
            <div className="text-center space-y-4 animate-float delay-100">
              {/* Robot with Target Illustration */}
              <div className="relative inline-block">
                <svg className="w-40 h-40" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Background glow */}
                  <circle cx="60" cy="60" r="50" fill="#FEF3C7" opacity="0.5"/>
                  
                  {/* Target/Bullseye */}
                  <g transform="translate(35, 20)">
                    <circle cx="15" cy="15" r="14" fill="#EA580C"/>
                    <circle cx="15" cy="15" r="10" fill="#FB923C"/>
                    <circle cx="15" cy="15" r="6" fill="#FDE68A"/>
                    <circle cx="15" cy="15" r="3" fill="#EA580C"/>
                    {/* Arrow in bullseye */}
                    <line x1="8" y1="8" x2="22" y2="22" stroke="#991B1B" strokeWidth="2"/>
                    <polygon points="22,22 18,22 22,18" fill="#991B1B"/>
                  </g>
                  
                  {/* Robot */}
                  <g transform="translate(50, 40)">
                    {/* Body */}
                    <rect x="10" y="20" width="30" height="35" rx="8" fill="#1E3A8A" stroke="#1E40AF" strokeWidth="2"/>
                    <circle cx="25" cy="32" r="3" fill="#60A5FA"/>
                    <rect x="18" y="40" width="4" height="8" rx="2" fill="#60A5FA"/>
                    <rect x="28" y="40" width="4" height="8" rx="2" fill="#60A5FA"/>
                    
                    {/* Head */}
                    <circle cx="25" cy="10" r="8" fill="#1E3A8A" stroke="#1E40AF" strokeWidth="2"/>
                    {/* Happy eyes */}
                    <path d="M 20 9 Q 21 11 22 9" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" fill="none"/>
                    <path d="M 28 9 Q 29 11 30 9" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" fill="none"/>
                    {/* Smile */}
                    <path d="M 20 13 Q 25 16 30 13" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" fill="none"/>
                    {/* Antenna */}
                    <line x1="25" y1="2" x2="25" y2="-2" stroke="#1E40AF" strokeWidth="2"/>
                    <circle cx="25" cy="-2" r="2" fill="#EA580C"/>
                    
                    {/* Arms */}
                    <rect x="2" y="25" width="8" height="4" rx="2" fill="#1E3A8A"/>
                    <rect x="40" y="25" width="8" height="4" rx="2" fill="#1E3A8A"/>
                    {/* Holding book */}
                    <rect x="40" y="28" width="10" height="12" rx="1" fill="#F97316" stroke="#EA580C" strokeWidth="1"/>
                    <line x1="42" y1="31" x2="48" y2="31" stroke="#FDE68A" strokeWidth="1"/>
                    <line x1="42" y1="34" x2="48" y2="34" stroke="#FDE68A" strokeWidth="1"/>
                    <line x1="42" y1="37" x2="48" y2="37" stroke="#FDE68A" strokeWidth="1"/>
                  </g>
                  
                  {/* Sparkles */}
                  <circle cx="25" cy="25" r="2" fill="#F59E0B" className="animate-ping"/>
                  <circle cx="95" cy="35" r="1.5" fill="#FCD34D" className="animate-pulse"/>
                  <circle cx="90" cy="80" r="1.5" fill="#FCD34D" className="animate-pulse delay-75"/>
                </svg>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900">
                Get Ready to<br/>Impress!
              </h3>
              <p className="text-sm text-gray-600 max-w-xs">
                Upload your job description and<br/>
                get the right questions to<br/>
                practice for your big opportunity!
              </p>
              
              {/* Sticky Note */}
              <div className="relative mt-6">
                <div className="bg-amber-100 border-l-4 border-amber-400 p-4 rounded-r-lg shadow-md transform rotate-2">
                  <div className="absolute -top-2 -right-2 w-6 h-6">
                    <div className="w-full h-full bg-red-500 rounded-full"></div>
                    <div className="absolute top-1 right-1 w-4 h-4 bg-red-600 rounded-full"></div>
                  </div>
                  <p className="text-xs font-handwriting text-amber-900 leading-relaxed" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                    Paste your job<br/>
                    description and<br/>
                    uncover common<br/>
                    and tricky interview<br/>
                    questions!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .delay-100 {
          animation-delay: 0.5s;
        }
        .delay-75 {
          animation-delay: 0.3s;
        }
      `}</style>
    </div>
  );
}

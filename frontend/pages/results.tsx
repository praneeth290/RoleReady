import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Database, Sparkles, AlertCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';

interface Question {
  id: string;
  question: string;
  domain: string;
  experience_level: string;
  tech_tags: string[];
  source: string;
  score?: number;
  difficulty?: string;
  answer?: string;
  isGenerated?: boolean;
}

const BADGE: Record<string, string> = {
  'Python Basics':  'bg-blue-100 text-blue-700',
  'Django':         'bg-emerald-100 text-emerald-700',
  'APIs':           'bg-purple-100 text-purple-700',
  'Database':       'bg-amber-100 text-amber-700',
  'backend':        'bg-blue-100 text-blue-700',
  'system_design':  'bg-indigo-100 text-indigo-700',
  'behavioral':     'bg-pink-100 text-pink-700',
  'mixed':          'bg-gray-100 text-gray-700',
  'High Priority':  'bg-orange-500 text-white',
  'Medium':         'bg-orange-400 text-white',
  'Low':            'bg-orange-300 text-white',
  default:          'bg-gray-100 text-gray-700',
};

function badge(label: string) {
  return BADGE[label] ?? BADGE.default;
}

function QuestionCard({ q }: { q: Question }) {
  return (
    <div className="border border-gray-200 rounded-lg bg-white p-5 hover:shadow-md transition-shadow fade-in">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className={`px-2.5 py-0.5 rounded text-xs font-semibold ${badge(q.domain)}`}>
              {q.domain}
            </span>
            {q.source && (
              <span className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded font-medium">
                {q.source}
              </span>
            )}
            {q.difficulty && (
              <span className="text-xs text-gray-500">{q.difficulty}</span>
            )}
            {q.score !== undefined && (
              <span className="text-xs text-gray-400">
                Score: {(q.score * 100).toFixed(0)}%
              </span>
            )}
          </div>

          <p className="text-sm font-medium text-gray-900 leading-relaxed">{q.question}</p>

          {q.tech_tags?.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {q.tech_tags.map(t => (
                <span key={t} className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Results() {
  const router = useRouter();
  const [dbQuestions, setDb] = useState<Question[]>([]);
  const [aiQuestions, setAi] = useState<Question[]>([]);
  const [jobTitle, setTitle] = useState('Backend Python Developer');
  const [genDate] = useState(new Date().toLocaleDateString('en-US', { year:'numeric', month:'short', day:'numeric' }));
  const [loading, setLoad] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('queryResults');
      const jd = sessionStorage.getItem('jobDescription') || '';

      if (!raw) {
        setError('No query results found. Please generate questions from the dashboard.');
        setLoad(false);
        return;
      }

      const data = JSON.parse(raw);

      // Check for error responses from backend
      if (data.error) {
        setError(`Backend error: ${data.error}`);
        setLoad(false);
        return;
      }

      if (data.detail) {
        const errorMsg = typeof data.detail === 'string' 
          ? data.detail 
          : Array.isArray(data.detail) 
            ? data.detail.map((e: any) => e.msg).join('; ')
            : 'An error occurred';
        setError(`Backend error: ${errorMsg}`);
        setLoad(false);
        return;
      }

      // Extract job title
      const titleMatch = jd.match(/(senior|junior|mid|lead)?\s*(backend|frontend|full.?stack|software|data|ml|devops)\s*(engineer|developer|scientist|architect)/i);
      if (titleMatch) setTitle(titleMatch[0].replace(/\b\w/g, c => c.toUpperCase()));

      // Validate that questions array exists and is an array
      if (!Array.isArray(data.questions) && !Array.isArray(data.generated)) {
        setError('Invalid response format from backend. Please try again.');
        setLoad(false);
        return;
      }

      // Parse database questions
      const dbQ: Question[] = (data.questions ?? [])
        .filter((q: any) => q && typeof q === 'object' && 'question' in q)
        .map((q: any, i: number) => ({
          id: String(q.id ?? `d${i}`),
          question: String(q.question ?? ''),
          domain: String(q.domain ?? 'mixed'),
          experience_level: String(q.experience_level ?? 'mid'),
          tech_tags: Array.isArray(q.tech_tags) ? q.tech_tags : [],
          source: String(q.source ?? 'archive'),
          score: typeof q.score === 'number' ? q.score : undefined,
          answer: String(q.answer ?? ''),
        }));

      // Parse AI-generated questions
      const aiQ: Question[] = (data.generated ?? [])
        .filter((q: any) => q && typeof q === 'object' && 'question' in q)
        .map((q: any, i: number) => ({
          id: String(q.id ?? `g${i}`),
          question: String(q.question ?? ''),
          domain: String(q.domain ?? 'High Priority'),
          experience_level: String(q.experience_level ?? 'mid'),
          tech_tags: Array.isArray(q.tech_tags) ? q.tech_tags : [],
          source: 'generated',
          isGenerated: true,
          difficulty: 'Based on JD requirements',
          answer: String(q.answer ?? ''),
        }));

      setDb(dbQ);
      setAi(aiQ);

      // Check if we found any relevant matches
      const foundMatch = data.found_match ?? true; // Default to true for backward compatibility
      
      if (!foundMatch && dbQ.length === 0) {
        setError('No questions found for the skills in your job description. These skills might not be in our RAG database yet.');
      } else if (dbQ.length === 0 && aiQ.length === 0) {
        setError('No questions found. Make sure your backend database is seeded with questions.');
      }
    } catch (err) {
      console.error('Parse error:', err);
      setError('Failed to load questions. Please try generating again.');
    } finally {
      setLoad(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <svg className="spinner w-10 h-10 border-4 border-orange-600 border-t-transparent rounded-full mx-auto mb-3" viewBox="0 0 24 24" />
            <p className="text-gray-500 text-sm">Loading questions…</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="max-w-3xl mx-auto px-4 py-12">
          <div className="bg-white rounded-xl shadow-sm border border-red-200 p-8">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-lg font-semibold text-red-900 mb-2">Error Loading Questions</h3>
                <p className="text-sm text-red-700 mb-4">{error}</p>
                <button
                  onClick={() => router.push('/')}
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium rounded-lg transition"
                >
                  ← Back to Dashboard
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Interview Questions for {jobTitle}
          </h2>
          <p className="text-sm text-gray-500 mt-1">Generated on {genDate}</p>
        </div>

        {/* Questions from Database */}
        <section className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded bg-orange-100 flex items-center justify-center">
              <Database className="w-4 h-4 text-orange-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Questions from Database</h3>
          </div>

          {dbQuestions.length === 0 ? (
            <div className="text-sm bg-white border border-yellow-200 rounded-lg p-6 text-center">
              <AlertCircle className="w-8 h-8 text-yellow-600 mx-auto mb-3" />
              <p className="font-semibold text-yellow-900 mb-2">Skills Not Found</p>
              <p className="text-yellow-800 mb-2">We couldn't find questions in our database matching the skills from your job description.</p>
              <p className="text-xs text-yellow-600">The skills you mentioned might not be in our RAG database yet. Try using different keywords or check back later.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {dbQuestions.map(q => (
                <QuestionCard key={q.id} q={q} />
              ))}
            </div>
          )}
        </section>

        {/* AI Suggested Questions */}
        {aiQuestions.length > 0 && (
          <section>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-5 mb-4 flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-orange-600 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">AI Suggested Important Questions</h3>
              <span className="ml-auto px-2.5 py-0.5 bg-orange-600 text-white text-xs font-bold rounded-full">
                AI Generated
              </span>
            </div>
            <div className="space-y-3">
              {aiQuestions.map(q => (
                <QuestionCard key={q.id} q={q} />
              ))}
            </div>
          </section>
        )}

        <div className="mt-10 text-center">
          <button
            onClick={() => router.push('/')}
            className="text-sm text-orange-600 hover:text-orange-700 font-medium"
          >
            ← Generate New Questions
          </button>
        </div>
      </main>
    </div>
  );
}

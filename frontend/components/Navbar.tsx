import React from 'react';
import Link from 'next/link';
import { Zap, User } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <p className="text-base font-bold text-gray-900 leading-none">Ignitz</p>
              <p className="text-[10px] text-gray-500 leading-none">QuestionForge</p>
            </div>
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/" className="text-sm font-medium pb-1 border-b-2 text-orange-600 border-orange-600">
              Dashboard
            </Link>
          </nav>
          <button className="w-9 h-9 bg-orange-600 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </header>
  );
}

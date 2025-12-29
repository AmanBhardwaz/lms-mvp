"use client";

import { useState } from "react";
import AuthGuard from "@/lib/authGuard";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex">
        {/* Mobile sidebar backdrop */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}
        
        {/* Sidebar */}
        <div 
          className={`fixed lg:static z-50 inset-y-0 left-0 w-64 bg-white dark:bg-gray-800 shadow-lg p-4 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="mb-8">
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-purple-600">
              Axonel Admin
            </h1>
          </div>
          
          <nav>
            <ul className="space-y-2">
              <li>
                <a 
                  href="/admin/dashboard" 
                  className="flex items-center p-3 text-gray-700 dark:text-gray-300 hover:bg-cyan-50 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                  onClick={() => window.innerWidth < 1024 && setSidebarOpen(false)}
                >
                  <svg className="w-5 h-5 mr-3 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                  </svg>
                  Dashboard
                </a>
              </li>
              <li>
                <a 
                  href="/admin/users" 
                  className="flex items-center p-3 text-gray-700 dark:text-gray-300 hover:bg-cyan-50 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                  onClick={() => window.innerWidth < 1024 && setSidebarOpen(false)}
                >
                  <svg className="w-5 h-5 mr-3 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                  </svg>
                  Manage Users
                </a>
              </li>
              <li>
                <a 
                  href="/admin/instructors" 
                  className="flex items-center p-3 text-gray-700 dark:text-gray-300 hover:bg-cyan-50 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                  onClick={() => window.innerWidth < 1024 && setSidebarOpen(false)}
                >
                  <svg className="w-5 h-5 mr-3 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                  Instructor Availability
                </a>
              </li>
              <li>
                <a 
                  href="/admin/approvals" 
                  className="flex items-center p-3 text-gray-700 dark:text-gray-300 hover:bg-cyan-50 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                  onClick={() => window.innerWidth < 1024 && setSidebarOpen(false)}
                >
                  <svg className="w-5 h-5 mr-3 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                  </svg>
                  Class Approvals
                </a>
              </li>
              <li>
                <a 
                  href="/admin/summary" 
                  className="flex items-center p-3 text-gray-700 dark:text-gray-300 hover:bg-cyan-50 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                  onClick={() => window.innerWidth < 1024 && setSidebarOpen(false)}
                >
                  <svg className="w-5 h-5 mr-3 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                  </svg>
                  Class Summary
                </a>
              </li>
            </ul>
          </nav>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 p-8">
          <div className="lg:hidden mb-6">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>
          {children}
        </div>
      </div>
    </AuthGuard>
  );
}

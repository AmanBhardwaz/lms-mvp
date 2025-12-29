import AuthGuard from "@/lib/authGuard";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex">
        {/* Sidebar */}
        <div className="w-64 bg-white dark:bg-gray-800 shadow-lg min-h-screen p-4 border-r border-gray-200 dark:border-gray-700">
          <div className="mb-8">
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-purple-600">
              Axonel Student
            </h1>
          </div>
          
          <nav>
            <ul className="space-y-2">
              <li>
                <a 
                  href="/student/dashboard" 
                  className="flex items-center p-3 text-gray-700 dark:text-gray-300 hover:bg-cyan-50 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                >
                  <svg className="w-5 h-5 mr-3 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                  </svg>
                  Dashboard
                </a>
              </li>
              <li>
                <a 
                  href="/student/history" 
                  className="flex items-center p-3 text-gray-700 dark:text-gray-300 hover:bg-cyan-50 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                >
                  <svg className="w-5 h-5 mr-3 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  Class History
                </a>
              </li>
            </ul>
          </nav>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 p-8">
          {children}
        </div>
      </div>
    </AuthGuard>
  );
}

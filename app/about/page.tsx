export default function AboutPage() {
  return (
    <div className="py-12 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
            About Axonel
          </h1>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We're on a mission to transform learning and development with innovative solutions
          </p>
        </div>

        <div className="mt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Our Story
              </h2>
              <p className="mt-6 text-lg text-gray-600 dark:text-gray-300">
                Founded in 2023, Axonel began with a simple idea: make learning accessible, engaging, and effective for everyone. What started as a small team of passionate educators and developers has grown into a platform trusted by thousands of learners and organizations worldwide.
              </p>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
                Today, we continue to push the boundaries of what's possible in online learning, combining cutting-edge technology with proven pedagogical methods to create experiences that truly make a difference.
              </p>
            </div>
            <div className="bg-gradient-to-br from-cyan-500 to-purple-600 rounded-2xl p-1">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-8">
                <div className="aspect-w-16 aspect-h-9">
                  <div className="bg-gray-200 dark:bg-gray-700 border-2 border-dashed rounded-xl w-full h-64 flex items-center justify-center text-gray-500">
                    Company Image
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white">
            Our Values
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
              <div className="bg-cyan-100 dark:bg-cyan-900/30 w-12 h-12 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                </svg>
              </div>
              <h3 className="mt-6 text-xl font-bold text-gray-900 dark:text-white">Innovation</h3>
              <p className="mt-3 text-gray-600 dark:text-gray-400">
                We constantly explore new technologies and methodologies to enhance the learning experience.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
              <div className="bg-cyan-100 dark:bg-cyan-900/30 w-12 h-12 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
              </div>
              <h3 className="mt-6 text-xl font-bold text-gray-900 dark:text-white">Community</h3>
              <p className="mt-3 text-gray-600 dark:text-gray-400">
                We believe in the power of collaborative learning and building meaningful connections.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
              <div className="bg-cyan-100 dark:bg-cyan-900/30 w-12 h-12 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <h3 className="mt-6 text-xl font-bold text-gray-900 dark:text-white">Excellence</h3>
              <p className="mt-3 text-gray-600 dark:text-gray-400">
                We're committed to delivering the highest quality educational experiences and support.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <div className="bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl p-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div>
                  <p className="text-4xl font-extrabold text-gray-900 dark:text-white">10K+</p>
                  <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">Learners</p>
                </div>
                <div>
                  <p className="text-4xl font-extrabold text-gray-900 dark:text-white">500+</p>
                  <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">Courses</p>
                </div>
                <div>
                  <p className="text-4xl font-extrabold text-gray-900 dark:text-white">50+</p>
                  <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">Instructors</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
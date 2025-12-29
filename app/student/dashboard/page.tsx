"use client";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";

import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";

type Session = {
  id: string;
  instructorEmail: string;
  slot: {
    day: string;
    start: string;
    end: string;
  };
  instructorConfirmed: boolean;
  studentConfirmed: boolean;
};

export default function StudentDashboard() {
  const uid = auth.currentUser?.uid;
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const handleLogout = async () => {
  await signOut(auth);
  router.replace("/login");
};


  useEffect(() => {
    if (!uid) return;

    const fetchSession = async () => {
      const q = query(
        collection(db, "classSessions"),
        where("studentId", "==", uid)
      );

      const snap = await getDocs(q);

      if (!snap.empty) {
        const d = snap.docs[0];
        const data = d.data();

        const insSnap = await getDoc(
          doc(db, "users", data.instructorId)
        );

        setSession({
          id: d.id,
          instructorEmail: insSnap.exists()
            ? insSnap.data().email
            : "Unknown instructor",
          slot: data.slot,
          instructorConfirmed: data.instructorConfirmed,
          studentConfirmed: data.studentConfirmed,
        });
      }

      setLoading(false);
    };

    fetchSession();
  }, [uid]);

  const confirmClass = async () => {
    if (!session) return;

    await updateDoc(doc(db, "classSessions", session.id), {
      studentConfirmed: true,
      status: "pending_admin",
    });

    alert("Thanks! Waiting for admin approval.");
    window.location.reload();
  };

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-purple-600">
        Loading dashboard…
      </div>
    </div>
  );
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Student Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Welcome back! Here's your class schedule and status.
        </p>
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-8">
        <button
          onClick={() => router.push("/student/history")}
          className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-purple-600 text-white rounded-lg shadow hover:from-cyan-700 hover:to-purple-700 transition-all duration-300"
        >
          View Class History
        </button>

        <button
          onClick={handleLogout}
          className="px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg shadow hover:from-red-600 hover:to-red-700 transition-all duration-300"
        >
          Logout
        </button>
      </div>

      {!session && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8 border border-gray-200 dark:border-gray-700 text-center">
          <svg className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
          </svg>
          <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">No Classes Scheduled</h3>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            You don't have any classes scheduled at the moment. Check back later or contact your administrator.
          </p>
        </div>
      )}

      {session && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700">
          <div className="p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Your Upcoming Class</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Details of your scheduled session</p>
              </div>
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                session.studentConfirmed ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 
                session.instructorConfirmed ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : 
                'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'}`}
              >
                {session.studentConfirmed ? 'Completed' : 
                 session.instructorConfirmed ? 'Confirmed' : 'Pending'}
              </span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                <p className="text-sm text-gray-500 dark:text-gray-400">Instructor</p>
                <p className="text-lg font-medium text-gray-900 dark:text-white mt-1">{session.instructorEmail}</p>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                <p className="text-sm text-gray-500 dark:text-gray-400">Time Slot</p>
                <p className="text-lg font-medium text-gray-900 dark:text-white mt-1">
                  {session.slot.day} ({session.slot.start} – {session.slot.end})
                </p>
              </div>
            </div>
            
            <div className="mt-8">
              {!session.instructorConfirmed && (
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                  <p className="text-blue-800 dark:text-blue-200 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path>
                    </svg>
                    Waiting for instructor confirmation…
                  </p>
                </div>
              )}

              {session.instructorConfirmed &&
                !session.studentConfirmed && (
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
                    <p className="text-yellow-800 dark:text-yellow-200 mb-4 flex items-center">
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path>
                      </svg>
                      Instructor has confirmed the class. Please confirm if the class happened.
                    </p>
                    <button
                      onClick={confirmClass}
                      className="px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg shadow hover:from-green-700 hover:to-green-800 transition-all duration-300"
                    >
                      Yes, class happened
                    </button>
                  </div>
                )}

              {session.studentConfirmed && (
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
                  <p className="text-green-800 dark:text-green-200 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                    </svg>
                    Class completed successfully! Thank you for confirming.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );

}

"use client";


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
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

/* ================= TYPES ================= */

type Session = {
  id: string;
  studentEmail: string;
  slot: {
    day: string;
    start: string;
    end: string;
  };
  instructorConfirmed: boolean;
};

/* ================= COMPONENT ================= */

export default function InstructorDashboard() {
  const router = useRouter();
  const uid = auth.currentUser?.uid;

  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!uid) return;

    const fetchSessions = async () => {
      const q = query(
        collection(db, "classSessions"),
        where("instructorId", "==", uid)
      );

      const snap = await getDocs(q);
      const list: Session[] = [];

      for (const d of snap.docs) {
        const data = d.data();

        const stuSnap = await getDoc(
          doc(db, "users", data.studentId)
        );

        list.push({
          id: d.id,
          studentEmail: stuSnap.exists()
            ? stuSnap.data().email
            : "Unknown student",
          slot: data.slot,
          instructorConfirmed: data.instructorConfirmed,
        });
      }

      setSessions(list);
      setLoading(false);
    };

    fetchSessions();
  }, [uid]);

  const confirmClass = async (sessionId: string) => {
    await updateDoc(doc(db, "classSessions", sessionId), {
      instructorConfirmed: true,
    });

    alert("Marked as completed. Waiting for student confirmation.");
    window.location.reload();
  };

  const logout = async () => {
    await signOut(auth);
    router.replace("/login");
  };

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-purple-600">
        Loading instructor dashboard…
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Instructor Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Manage your classes and confirm attendance.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-8">
        <button
          onClick={() => router.push("/instructor/history")}
          className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-purple-600 text-white rounded-lg shadow hover:from-cyan-700 hover:to-purple-700 transition-all duration-300"
        >
          View Teaching History
        </button>

        <button
          onClick={logout}
          className="px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg shadow hover:from-red-600 hover:to-red-700 transition-all duration-300"
        >
          Logout
        </button>
      </div>

      {sessions.length === 0 && (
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

      {sessions.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sessions.map((s) => (
            <div key={s.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow duration-300">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{s.studentEmail}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Class session details</p>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  s.instructorConfirmed ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'}`}
                >
                  {s.instructorConfirmed ? 'Completed' : 'Pending'}
                </span>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Day:</span>
                  <span className="text-gray-900 dark:text-white font-medium">{s.slot.day}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Time:</span>
                  <span className="text-gray-900 dark:text-white font-medium">{s.slot.start} – {s.slot.end}</span>
                </div>
              </div>
              
              <div className="mt-6">
                {!s.instructorConfirmed ? (
                  <button
                    onClick={() => confirmClass(s.id)}
                    className="w-full py-2 px-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg shadow hover:from-green-700 hover:to-green-800 transition-all duration-300"
                  >
                    Yes, class happened
                  </button>
                ) : (
                  <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800 text-center">
                    <p className="text-green-800 dark:text-green-200 flex items-center justify-center">
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                      </svg>
                      Class confirmed
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

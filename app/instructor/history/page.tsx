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
} from "firebase/firestore";

type Row = {
  studentEmail: string;
  slot: { day: string; start: string; end: string };
};

export default function InstructorHistory() {
  const uid = auth.currentUser?.uid;
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!uid) return;

    const loadHistory = async () => {
      const q = query(
        collection(db, "classSessions"),
        where("instructorId", "==", uid),
        where("status", "==", "completed")
      );

      const snap = await getDocs(q);
      const list: Row[] = [];

      for (const d of snap.docs) {
        const data = d.data();
        const stuSnap = await getDoc(
          doc(db, "users", data.studentId)
        );

        list.push({
          studentEmail: stuSnap.exists()
            ? stuSnap.data().email
            : "Unknown",
          slot: data.slot,
        });
      }

      setRows(list);
      setLoading(false);
    };

    loadHistory();
  }, [uid]);

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-purple-600">
        Loading history…
      </div>
    </div>
  );
  
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Teaching History</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          View your completed teaching sessions
        </p>
      </div>
  
      {rows.length === 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8 border border-gray-200 dark:border-gray-700 text-center">
          <svg className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 002 2h2a2 2 0 002-2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
          </svg>
          <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">No Completed Sessions</h3>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            You haven't completed any teaching sessions yet. Your completed sessions will appear here.
          </p>
        </div>
      )}
  
      {rows.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700">
          <div className="overflow-x-auto sm:hidden">
            <div className="p-4 space-y-4">
              {rows.map((r, i) => (
                <div key={i} className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">Student</p>
                      <p className="text-sm text-gray-700 dark:text-gray-300">{r.studentEmail}</p>
                    </div>
                  </div>
                  <div className="mt-2">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Day</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{r.slot.day}</p>
                  </div>
                  <div className="mt-2">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Time Slot</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{r.slot.start} – {r.slot.end}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden sm:block overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Student</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Day</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Time Slot</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {rows.map((r, i) => (
                  <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{r.studentEmail}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 dark:text-white">{r.slot.day}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 dark:text-white">{r.slot.start} – {r.slot.end}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

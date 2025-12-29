"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";

type Row = {
  id: string;
  instructorEmail: string;
  studentEmail: string;
  slot: {
    day: string;
    start: string;
    end: string;
  };
};

export default function AdminApprovals() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPending = async () => {
      const q = query(
        collection(db, "classSessions"),
        where("status", "==", "pending_admin")
      );

      const snap = await getDocs(q);
      const list: Row[] = [];

      for (const d of snap.docs) {
        const data = d.data();

        const insSnap = await getDoc(
          doc(db, "users", data.instructorId)
        );
        const stuSnap = await getDoc(
          doc(db, "users", data.studentId)
        );

        list.push({
          id: d.id,
          instructorEmail: insSnap.exists()
            ? insSnap.data().email
            : "Unknown",
          studentEmail: stuSnap.exists()
            ? stuSnap.data().email
            : "Unknown",
          slot: data.slot,
        });
      }

      setRows(list);
      setLoading(false);
    };

    fetchPending();
  }, []);

  const approveClass = async (id: string) => {
    await updateDoc(doc(db, "classSessions", id), {
      status: "completed",
    });

    alert("Class approved ✅");
    window.location.reload();
  };

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-purple-600">
        Loading approvals…
      </div>
    </div>
  );
  
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Pending Class Approvals</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Review and approve pending class requests
        </p>
      </div>
  
      {rows.length === 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8 border border-gray-200 dark:border-gray-700 text-center">
          <svg className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
          </svg>
          <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">No pending approvals</h3>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            There are no class requests waiting for approval.
          </p>
        </div>
      )}
  
      {rows.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rows.map((r) => (
            <div
              key={r.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center">
                  <div className="p-2 rounded-lg bg-cyan-100 dark:bg-cyan-900/30">
                    <svg className="w-5 h-5 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white">Class Request</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">#{r.id.substring(0, 8)}</p>
                  </div>
                </div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
                  Pending
                </span>
              </div>
                
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Instructor</p>
                  <p className="text-sm text-gray-900 dark:text-white truncate">{r.instructorEmail}</p>
                </div>
                  
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Student</p>
                  <p className="text-sm text-gray-900 dark:text-white truncate">{r.studentEmail}</p>
                </div>
                  
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Time Slot</p>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {r.slot.day} ({r.slot.start} – {r.slot.end})
                  </p>
                </div>
              </div>
                
              <div className="mt-6">
                <button
                  onClick={() => approveClass(r.id)}
                  className="w-full py-2 px-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg shadow hover:from-green-700 hover:to-green-800 transition-all duration-300"
                >
                  Approve Request
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

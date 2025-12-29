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
} from "firebase/firestore";

type CountRow = {
  email: string;
  count: number;
};

export default function AdminSummary() {
  const [instructors, setInstructors] = useState<CountRow[]>([]);
  const [students, setStudents] = useState<CountRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSummary = async () => {
      const q = query(
        collection(db, "classSessions"),
        where("status", "==", "completed")
      );

      const snap = await getDocs(q);

      const instructorMap: Record<string, number> = {};
      const studentMap: Record<string, number> = {};

      snap.docs.forEach((d) => {
        const data = d.data();
        instructorMap[data.instructorId] =
          (instructorMap[data.instructorId] || 0) + 1;
        studentMap[data.studentId] =
          (studentMap[data.studentId] || 0) + 1;
      });

      const instructorRows: CountRow[] = [];
      const studentRows: CountRow[] = [];

      for (const id in instructorMap) {
        const snap = await getDoc(doc(db, "users", id));
        instructorRows.push({
          email: snap.exists() ? snap.data().email : "Unknown",
          count: instructorMap[id],
        });
      }

      for (const id in studentMap) {
        const snap = await getDoc(doc(db, "users", id));
        studentRows.push({
          email: snap.exists() ? snap.data().email : "Unknown",
          count: studentMap[id],
        });
      }

      setInstructors(instructorRows);
      setStudents(studentRows);
      setLoading(false);
    };

    loadSummary();
  }, []);

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-purple-600">
        Loading summary…
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Class Summary</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          View class completion statistics
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Instructor Summary */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center mb-6">
            <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/30">
              <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white ml-3">Instructor Performance</h2>
          </div>

          {instructors.length === 0 && (
            <div className="text-center py-8">
              <svg className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">No completed classes</h3>
              <p className="mt-1 text-gray-600 dark:text-gray-400">
                No classes have been completed yet.
              </p>
            </div>
          )}

          {instructors.length > 0 && (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {instructors.map((r, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-gray-900 dark:text-white truncate">{r.email}</div>
                  <div className="flex items-center">
                    <span className="text-lg font-bold text-cyan-600 dark:text-cyan-400 mr-2">{r.count}</span>
                    <span className="text-gray-600 dark:text-gray-400">classes</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Student Summary */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center mb-6">
            <div className="p-3 rounded-lg bg-cyan-100 dark:bg-cyan-900/30">
              <svg className="w-6 h-6 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white ml-3">Student Attendance</h2>
          </div>

          {students.length === 0 && (
            <div className="text-center py-8">
              <svg className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
              </svg>
              <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">No completed classes</h3>
              <p className="mt-1 text-gray-600 dark:text-gray-400">
                No classes have been completed yet.
              </p>
            </div>
          )}

          {students.length > 0 && (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {students.map((r, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-gray-900 dark:text-white truncate">{r.email}</div>
                  <div className="flex items-center">
                    <span className="text-lg font-bold text-cyan-600 dark:text-cyan-400 mr-2">{r.count}</span>
                    <span className="text-gray-600 dark:text-gray-400">classes</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

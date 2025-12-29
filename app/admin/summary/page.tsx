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

  if (loading) return <p className="p-6">Loading summary…</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">
        Class Summary
      </h1>

      {/* Instructor Summary */}
      <h2 className="text-xl font-semibold mb-2">
        Instructor Performance
      </h2>

      {instructors.length === 0 && (
        <p>No completed classes yet.</p>
      )}

      {instructors.map((r, i) => (
        <div key={i} className="border p-2 mb-2">
          {r.email} — <strong>{r.count}</strong> classes
        </div>
      ))}

      {/* Student Summary */}
      <h2 className="text-xl font-semibold mt-6 mb-2">
        Student Attendance
      </h2>

      {students.map((r, i) => (
        <div key={i} className="border p-2 mb-2">
          {r.email} — <strong>{r.count}</strong> classes
        </div>
      ))}
    </div>
  );
}

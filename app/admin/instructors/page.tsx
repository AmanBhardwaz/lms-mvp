"use client";

import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  doc,
  getDoc,
  addDoc,
  Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

/* ================= TYPES ================= */

type Instructor = {
  id: string;
  email: string;
};

type Student = {
  id: string;
  email: string;
};

type Slot = {
  day: string;
  start: string;
  end: string;
};

/* ================= COMPONENT ================= */

export default function AdminInstructorAvailability() {
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [slots, setSlots] = useState<Slot[]>([]);

  const [selectedInstructor, setSelectedInstructor] = useState<string | null>(
    null
  );
  const [selectedStudent, setSelectedStudent] = useState("");
  const [loading, setLoading] = useState(true);

  /* ========== LOAD INSTRUCTORS + STUDENTS ========== */
  useEffect(() => {
    const loadUsers = async () => {
      const snap = await getDocs(collection(db, "users"));

      const instructorsList: Instructor[] = [];
      const studentsList: Student[] = [];

      snap.docs.forEach((d) => {
        const data = d.data();
        if (data.active && data.role === "instructor") {
          instructorsList.push({ id: d.id, email: data.email });
        }
        if (data.active && data.role === "student") {
          studentsList.push({ id: d.id, email: data.email });
        }
      });

      setInstructors(instructorsList);
      setStudents(studentsList);
      setLoading(false);
    };

    loadUsers();
  }, []);

  /* ========== LOAD AVAILABILITY ========== */
  const viewAvailability = async (instructorId: string) => {
    setSelectedInstructor(instructorId);
    setSelectedStudent("");

    const snap = await getDoc(
      doc(db, "instructorAvailability", instructorId)
    );

    if (snap.exists()) {
      setSlots(snap.data().slots || []);
    } else {
      setSlots([]);
    }
  };

  /* ========== ASSIGN SLOT ========== */
  const assignSlot = async (slot: Slot) => {
  if (!selectedInstructor || !selectedStudent) {
    alert("Select student first");
    return;
  }

  // 1️⃣ Assignment (scheduling)
  await addDoc(collection(db, "assignments"), {
    instructorId: selectedInstructor,
    studentId: selectedStudent,
    slot,
    status: "active",
    createdAt: Timestamp.now(),
  });

  // 2️⃣ Class session (tracking)
  await addDoc(collection(db, "classSessions"), {
    instructorId: selectedInstructor,
    studentId: selectedStudent,
    slot,
    instructorConfirmed: false,
    studentConfirmed: false,
    status: "scheduled",
    createdAt: Timestamp.now(),
  });

  alert("Student assigned & class session created ✅");
};

  

  /* ========== UI ========== */

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-purple-600">
        Loading instructors…
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Instructor Availability</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          View and manage instructor schedules
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* ========== INSTRUCTOR LIST ========== */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Instructors</h2>

            {instructors.length === 0 && (
              <p className="text-gray-600 dark:text-gray-400">No instructors found</p>
            )}

            <div className="space-y-2 max-h-96 overflow-y-auto">
              {instructors.map((ins) => (
                <div
                  key={ins.id}
                  onClick={() => viewAvailability(ins.id)}
                  className={`cursor-pointer p-3 rounded-lg transition-colors duration-200 ${
                    selectedInstructor === ins.id 
                      ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white" 
                      : "bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
                  }`}
                >
                  {ins.email}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ========== AVAILABILITY + ASSIGN ========== */}
        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Available Slots</h2>

            {selectedInstructor === null && (
              <div className="flex justify-center items-center h-64">
                <p className="text-gray-600 dark:text-gray-400 text-lg">Select an instructor to view availability</p>
              </div>
            )}

            {selectedInstructor !== null && (
              <>
                {/* Student selector */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Select Student</label>
                  <select
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition"
                    value={selectedStudent}
                    onChange={(e) => setSelectedStudent(e.target.value)}
                  >
                    <option value="">Select student</option>
                    {students.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.email}
                      </option>
                    ))}
                  </select>
                </div>

                {slots.length === 0 && (
                  <div className="flex justify-center items-center h-32">
                    <p className="text-gray-600 dark:text-gray-400">No slots added yet</p>
                  </div>
                )}

                <div className="space-y-3">
                  {slots.map((s, i) => (
                    <div
                      key={i}
                      className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 flex flex-col sm:flex-row justify-between items-center gap-4"
                    >
                      <div className="text-gray-900 dark:text-white">
                        <span className="font-medium">{s.day}</span>: {s.start} – {s.end}
                      </div>
                      <button
                        onClick={() => assignSlot(s)}
                        className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-purple-600 text-white rounded-lg shadow hover:from-cyan-700 hover:to-purple-700 transition-all duration-300"
                        disabled={!selectedStudent}
                      >
                        Assign Student
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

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

  if (loading) return <p className="p-6">Loading instructors…</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Instructor Availability
      </h1>

      <div className="flex gap-6">
        {/* ========== INSTRUCTOR LIST ========== */}
        <div className="w-1/3 border p-3">
          <h2 className="font-semibold mb-2">Instructors</h2>

          {instructors.length === 0 && <p>No instructors found</p>}

          {instructors.map((ins) => (
            <div
              key={ins.id}
              onClick={() => viewAvailability(ins.id)}
              className={`cursor-pointer p-2 border mb-2 ${
                selectedInstructor === ins.id ? "bg-gray-200" : ""
              }`}
            >
              {ins.email}
            </div>
          ))}
        </div>

        {/* ========== AVAILABILITY + ASSIGN ========== */}
        <div className="w-2/3 border p-3">
          <h2 className="font-semibold mb-2">Available Slots</h2>

          {selectedInstructor === null && (
            <p>Select an instructor to view availability</p>
          )}

          {selectedInstructor !== null && (
            <>
              {/* Student selector */}
              <select
                className="border p-2 mb-4 w-full"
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

              {slots.length === 0 && <p>No slots added yet</p>}

              <ul className="space-y-2">
                {slots.map((s, i) => (
                  <li
                    key={i}
                    className="border p-2 flex justify-between items-center"
                  >
                    <span>
                      {s.day}: {s.start} – {s.end}
                    </span>

                    <button
                      onClick={() => assignSlot(s)}
                      className="px-3 py-1 bg-black text-white text-sm rounded"
                    >
                      Assign
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

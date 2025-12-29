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

  if (loading) return <p className="p-6">Loading instructor dashboard…</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Instructor Dashboard
      </h1>

      {sessions.length === 0 && (
        <p className="text-gray-600">
          No classes assigned yet.
        </p>
      )}

      {sessions.map((s) => (
        <div key={s.id} className="border p-4 mb-4 rounded">
          <p>
            <strong>Student:</strong> {s.studentEmail}
          </p>

          <p>
            <strong>Slot:</strong>{" "}
            {s.slot.day} ({s.slot.start} – {s.slot.end})
          </p>

          {!s.instructorConfirmed ? (
            <button
              onClick={() => confirmClass(s.id)}
              className="mt-3 px-4 py-2 bg-black text-white rounded"
            >
              Yes, class happened
            </button>
          ) : (
            <p className="mt-3 text-green-600">
              ✔ class done
            </p>
          )}
        </div>
      ))}

      <button
        onClick={logout}
        className="mt-6 px-4 py-2 bg-red-500 text-white rounded"
      >
        Logout
      </button>
      <button
  onClick={() => router.push("/instructor/history")}
  className="mb-4 px-4 py-2 bg-blue-600 text-white rounded"
>
  View Teaching History
</button>

    </div>
  );
}

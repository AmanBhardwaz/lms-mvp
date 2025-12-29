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

  if (loading) return <p className="p-6">Loading dashboard…</p>;
return (
  <div className="p-6">
    <h1 className="text-2xl font-bold mb-4">
      Student Dashboard
    </h1>

    {/* ACTION BUTTONS */}
    <div className="flex gap-3 mb-4">
      <button
        onClick={() => router.push("/student/history")}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        View Class History
      </button>

      <button
        onClick={handleLogout}
        className="px-4 py-2 bg-red-500 text-white rounded"
      >
        Logout
      </button>
    </div>

    {!session && (
      <p className="text-gray-600">
        No class assigned yet.
      </p>
    )}

    {session && (
      <div className="border p-4 rounded">
        <p>
          <strong>Instructor:</strong>{" "}
          {session.instructorEmail}
        </p>

        <p>
          <strong>Slot:</strong>{" "}
          {session.slot.day} (
          {session.slot.start} – {session.slot.end})
        </p>

        {!session.instructorConfirmed && (
          <p className="mt-3 text-gray-600">
            Waiting for instructor confirmation…
          </p>
        )}

        {session.instructorConfirmed &&
          !session.studentConfirmed && (
            <button
              onClick={confirmClass}
              className="mt-3 px-4 py-2 bg-black text-white rounded"
            >
              Yes, class happened
            </button>
          )}

        {session.studentConfirmed && (
          <p className="mt-3 text-green-600">
            ✔ class done
          </p>
        )}
      </div>
    )}
  </div>
);

}

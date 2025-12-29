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

  if (loading) return <p className="p-6">Loading approvals…</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Pending Class Approvals
      </h1>

      {rows.length === 0 && (
        <p className="text-gray-600">
          No pending approvals.
        </p>
      )}

      {rows.map((r) => (
        <div
          key={r.id}
          className="border p-4 mb-3 rounded"
        >
          <p>
            <strong>Instructor:</strong>{" "}
            {r.instructorEmail}
          </p>
          <p>
            <strong>Student:</strong>{" "}
            {r.studentEmail}
          </p>
          <p>
            <strong>Slot:</strong>{" "}
            {r.slot.day} ({r.slot.start} – {r.slot.end})
          </p>

          <button
            onClick={() => approveClass(r.id)}
            className="mt-3 px-4 py-2 bg-green-600 text-white rounded"
          >
            Approve
          </button>
        </div>
      ))}
    </div>
  );
}

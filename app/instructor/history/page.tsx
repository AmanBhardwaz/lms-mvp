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

  if (loading) return <p className="p-6">Loading history…</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Teaching History
      </h1>

      {rows.length === 0 && (
        <p>No completed sessions yet.</p>
      )}

      {rows.map((r, i) => (
        <div key={i} className="border p-3 mb-3 rounded">
          <p>
            <strong>Student:</strong>{" "}
            {r.studentEmail}
          </p>
          <p>
            <strong>Slot:</strong>{" "}
            {r.slot.day} ({r.slot.start} – {r.slot.end})
          </p>
        </div>
      ))}
    </div>
  );
}

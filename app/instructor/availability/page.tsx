"use client";

import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
} from "firebase/firestore";

type Slot = {
  day: string;
  start: string;
  end: string;
};

export default function InstructorAvailability() {
  const [slots, setSlots] = useState<Slot[]>([]);
  const [day, setDay] = useState("Monday");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  const uid = auth.currentUser?.uid;

  const fetchSlots = async () => {
    if (!uid) return;
    const snap = await getDoc(
      doc(db, "instructorAvailability", uid)
    );
    if (snap.exists()) {
      setSlots(snap.data().slots || []);
    }
  };

  useEffect(() => {
    fetchSlots();
  }, [uid]);

  const addSlot = async () => {
    if (!start || !end || !uid) return;

    const newSlot = { day, start, end };
    const updatedSlots = [...slots, newSlot];

    if (slots.length === 0) {
      await setDoc(doc(db, "instructorAvailability", uid), {
        slots: updatedSlots,
      });
    } else {
      await updateDoc(doc(db, "instructorAvailability", uid), {
        slots: updatedSlots,
      });
    }

    setSlots(updatedSlots);
    setStart("");
    setEnd("");
  };

  const removeSlot = async (index: number) => {
    if (!uid) return;
    const updatedSlots = slots.filter((_, i) => i !== index);
    await updateDoc(doc(db, "instructorAvailability", uid), {
      slots: updatedSlots,
    });
    setSlots(updatedSlots);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        My Availability
      </h1>

      <div className="flex gap-2 mb-4">
        <select
          value={day}
          onChange={(e) => setDay(e.target.value)}
          className="border p-2"
        >
          {[
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ].map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>

        <input
          type="time"
          value={start}
          onChange={(e) => setStart(e.target.value)}
          className="border p-2"
        />

        <input
          type="time"
          value={end}
          onChange={(e) => setEnd(e.target.value)}
          className="border p-2"
        />

        <button
          onClick={addSlot}
          className="px-4 py-2 bg-black text-white"
        >
          Add Slot
        </button>
      </div>

      <ul className="space-y-2">
        {slots.map((s, i) => (
          <li
            key={i}
            className="flex justify-between border p-2"
          >
            <span>
              {s.day}: {s.start} – {s.end}
            </span>
            <button
              onClick={() => removeSlot(i)}
              className="text-red-500"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

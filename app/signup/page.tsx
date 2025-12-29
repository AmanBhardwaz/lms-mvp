"use client";

import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSignup = async () => {
    try {
      const res = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await setDoc(doc(db, "users", res.user.uid), {
        email,
        role: "student", // default
        createdAt: new Date(),
      });

      router.push("/login");
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="h-screen flex justify-center items-center">
      <div className="w-80 space-y-4">
        <h2 className="text-2xl font-bold">Sign Up</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full border px-3 py-2"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border px-3 py-2"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleSignup}
          className="w-full bg-black text-white py-2"
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

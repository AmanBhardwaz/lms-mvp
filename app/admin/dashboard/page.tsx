"use client";

import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/login"); // IMPORTANT
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <p className="text-gray-500 mt-2">
        Welcome, Admin
      </p>

      <button
        onClick={handleLogout}
        className="mt-4 px-4 py-2 bg-red-500 text-white rounded"
      >
        Logout
      </button>
      <button
  onClick={() => router.push("/admin/users")}
  className="mt-4 px-4 py-2 bg-black text-white rounded"
>
  Manage Users
</button>
<button
  onClick={() => router.push("/admin/instructors")}
  className="mt-2 px-4 py-2 bg-black text-white rounded"
>
  View Instructor Availability
</button>
<button
  onClick={() => router.push("/admin/approvals")}
  className="mt-2  px-4 py-2 bg-black text-white rounded"
>
  Class Approvals
</button>
<button
  onClick={() => router.push("/admin/summary")}
  className="mt-2 px-4 py-2 bg-black text-white rounded"
>
  Class Summary
</button>


    </div>
    
  );
}

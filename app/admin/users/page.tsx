"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";

type User = {
  id: string;
  email: string;
  role: string;
  active: boolean;
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    const snapshot = await getDocs(collection(db, "users"));
    const list: User[] = snapshot.docs.map((docu) => ({
      id: docu.id,
      ...(docu.data() as Omit<User, "id">),
    }));
    setUsers(list);
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const updateRole = async (id: string, role: string) => {
    await updateDoc(doc(db, "users", id), { role });
    fetchUsers();
  };

  const toggleActive = async (id: string, active: boolean) => {
    await updateDoc(doc(db, "users", id), { active: !active });
    fetchUsers();
  };

  if (loading) return <p className="p-6">Loading users...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Users</h1>

      <table className="w-full border">
        <thead>
          <tr className="border-b">
            <th className="p-2 text-left">Email</th>
            <th className="p-2">Role</th>
            <th className="p-2">Status</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="border-b">
              <td className="p-2">{u.email}</td>
              <td className="p-2 text-center">{u.role}</td>
              <td className="p-2 text-center">
                {u.active ? "Active" : "Disabled"}
              </td>
              <td className="p-2 space-x-2 text-center">
                {u.role !== "admin" && (
                  <button
                    onClick={() =>
                      updateRole(
                        u.id,
                        u.role === "student" ? "instructor" : "student"
                      )
                    }
                    className="px-2 py-1 bg-blue-500 text-white text-sm rounded"
                  >
                    {u.role === "student"
                      ? "Make Instructor"
                      : "Make Student"}
                  </button>
                )}

                <button
                  onClick={() => toggleActive(u.id, u.active)}
                  className="px-2 py-1 bg-red-500 text-white text-sm rounded"
                >
                  {u.active ? "Disable" : "Enable"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

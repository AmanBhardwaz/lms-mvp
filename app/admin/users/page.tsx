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

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-purple-600">
        Loading users...
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">User Management</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Manage all users in the system
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700">
        <div className="overflow-x-auto sm:hidden">
          <div className="p-4 space-y-4">
            {users.map((u) => (
              <div key={u.id} className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Email</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{u.email}</p>
                  </div>
                </div>
                <div className="mt-2">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Role</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300 capitalize">{u.role}</p>
                </div>
                <div className="mt-2">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Status</p>
                  <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full mt-1 ${u.active ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'}`}>
                    {u.active ? 'Active' : 'Disabled'}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {u.role !== "admin" && (
                    <button
                      onClick={() =>
                        updateRole(
                          u.id,
                          u.role === "student" ? "instructor" : "student"
                        )
                      }
                      className="px-3 py-1 bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-xs rounded-lg shadow hover:from-cyan-700 hover:to-blue-700 transition-all duration-300"
                    >
                      {u.role === "student"
                        ? "Make Instructor"
                        : "Make Student"}
                    </button>
                  )}
                  <button
                    onClick={() => toggleActive(u.id, u.active)}
                    className={`px-3 py-1 text-xs rounded-lg shadow transition-all duration-300 ${u.active ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white' : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white'}`}
                  >
                    {u.active ? "Disable" : "Enable"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="hidden sm:block overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Email</th>
                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Role</th>
                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{u.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <div className="text-sm text-gray-900 dark:text-white capitalize">{u.role}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${u.active ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'}`}>
                      {u.active ? 'Active' : 'Disabled'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                    <div className="flex justify-center space-x-2">
                      {u.role !== "admin" && (
                        <button
                          onClick={() =>
                            updateRole(
                              u.id,
                              u.role === "student" ? "instructor" : "student"
                            )
                          }
                          className="px-3 py-1 bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-sm rounded-lg shadow hover:from-cyan-700 hover:to-blue-700 transition-all duration-300"
                        >
                          {u.role === "student"
                            ? "Make Instructor"
                            : "Make Student"}
                        </button>
                      )}
                      <button
                        onClick={() => toggleActive(u.id, u.active)}
                        className={`px-3 py-1 text-sm rounded-lg shadow transition-all duration-300 ${u.active ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white' : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white'}`}
                      >
                        {u.active ? "Disable" : "Enable"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

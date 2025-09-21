'use client';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function AdminUsers() {
  const { data: session, status } = useSession({ required: true, onUnauthenticated: () => redirect('/auth/login') });
  const [users, setUsers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editRole, setEditRole] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (session?.user?.role === 'admin') {
      fetch('/api/users')
        .then((res) => res.json())
        .then(setUsers)
        .catch(() => setError('Failed to fetch users'));
    }
  }, [session]);

  if (status === 'loading' || session?.user?.role !== 'admin') return <div>Loading...</div>;

  const handleEdit = (user) => {
    setEditingId(user._id);
    setEditRole(user.role);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    const res = await fetch(`/api/users`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: editingId, role: editRole }),
    });
    if (res.ok) {
      const updatedUser = await res.json();
      setUsers(users.map((u) => (u._id === editingId ? updatedUser : u)));
      setEditingId(null);
    } else {
      setError('Failed to update user');
    }
  };

  const handleDelete = async (id) => {
    setError('');
    const res = await fetch(`/api/users`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setUsers(users.filter((u) => u._id !== id));
    } else {
      setError('Failed to delete user');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Manage Users</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div className="grid grid-cols-1 gap-4">
        {users.map((user) => (
          <div key={user._id} className="border p-4 rounded-lg shadow">
            <p><strong>{user.name}</strong> ({user.email})</p>
            {editingId === user._id ? (
              <form onSubmit={handleUpdate} className="flex gap-4 mt-2">
                <select
                  value={editRole}
                  onChange={(e) => setEditRole(e.target.value)}
                  className="border p-2 rounded"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
                <button type="submit" className="bg-blue-500 text-white p-2 rounded">Update</button>
                <button type="button" onClick={() => setEditingId(null)} className="bg-gray-500 text-white p-2 rounded">Cancel</button>
              </form>
            ) : (
              <p>Role: {user.role}</p>
            )}
            <button onClick={() => handleEdit(user)} className="text-blue-500 mr-2">Edit Role</button>
            <button onClick={() => handleDelete(user._id)} className="text-red-500">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
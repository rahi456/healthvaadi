import React, { useState } from 'react';
import { Search, UserCheck, UserX, Users } from 'lucide-react';

const usersData = [
  { id: 1, name: 'Priya Sharma', email: 'priya.sharma@example.com', phone: '+91 98765 43210', joined: '2024-01-15', status: 'Active', plan: 'Premium' },
  { id: 2, name: 'Rahul Mehta', email: 'rahul.mehta@example.com', phone: '+91 87654 32109', joined: '2024-02-20', status: 'Active', plan: 'Basic' },
  { id: 3, name: 'Kavita Patel', email: 'kavita.patel@example.com', phone: '+91 76543 21098', joined: '2024-03-10', status: 'Inactive', plan: 'Basic' },
  { id: 4, name: 'Ananya Singh', email: 'ananya.singh@example.com', phone: '+91 65432 10987', joined: '2024-03-22', status: 'Active', plan: 'Premium' },
  { id: 5, name: 'Suresh Kumar', email: 'suresh.kumar@example.com', phone: '+91 54321 09876', joined: '2024-04-05', status: 'Active', plan: 'Premium' },
  { id: 6, name: 'Meera Nair', email: 'meera.nair@example.com', phone: '+91 43210 98765', joined: '2024-04-18', status: 'Active', plan: 'Basic' },
  { id: 7, name: 'Arjun Reddy', email: 'arjun.reddy@example.com', phone: '+91 32109 87654', joined: '2024-05-01', status: 'Inactive', plan: 'Basic' },
  { id: 8, name: 'Deepa Verma', email: 'deepa.verma@example.com', phone: '+91 21098 76543', joined: '2024-05-14', status: 'Active', plan: 'Premium' },
  { id: 9, name: 'Vikram Joshi', email: 'vikram.joshi@example.com', phone: '+91 10987 65432', joined: '2024-06-02', status: 'Active', plan: 'Basic' },
  { id: 10, name: 'Pooja Iyer', email: 'pooja.iyer@example.com', phone: '+91 99876 54321', joined: '2024-06-15', status: 'Active', plan: 'Premium' },
];

export const AdminUsers: React.FC = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'All' | 'Active' | 'Inactive'>('All');

  const filtered = usersData.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || u.status === filter;
    return matchSearch && matchFilter;
  });

  const activeCount = usersData.filter((u) => u.status === 'Active').length;
  const inactiveCount = usersData.filter((u) => u.status === 'Inactive').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-hv-forest">List of Users</h2>
        <p className="text-gray-500 text-sm mt-1">Manage all registered Healthvadi members</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
          <div className="bg-hv-forest p-2 rounded-lg"><Users size={18} className="text-white" /></div>
          <div>
            <p className="text-xs text-gray-400">Total Users</p>
            <p className="text-xl font-bold text-hv-forest">{usersData.length}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
          <div className="bg-green-500 p-2 rounded-lg"><UserCheck size={18} className="text-white" /></div>
          <div>
            <p className="text-xs text-gray-400">Active</p>
            <p className="text-xl font-bold text-green-600">{activeCount}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
          <div className="bg-red-400 p-2 rounded-lg"><UserX size={18} className="text-white" /></div>
          <div>
            <p className="text-xs text-gray-400">Inactive</p>
            <p className="text-xl font-bold text-red-500">{inactiveCount}</p>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Table Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 border-b border-gray-100">
          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-hv-forest"
            />
          </div>
          <div className="flex gap-2">
            {(['All', 'Active', 'Inactive'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-colors ${
                  filter === f
                    ? 'bg-hv-forest text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 text-left">#</th>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">Phone</th>
                <th className="px-4 py-3 text-left">Joined</th>
                <th className="px-4 py-3 text-left">Plan</th>
                <th className="px-4 py-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-gray-400">
                    No users found.
                  </td>
                </tr>
              ) : (
                filtered.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-gray-400">{user.id}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-hv-forest text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                          {user.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <span className="font-medium text-gray-800">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{user.email}</td>
                    <td className="px-4 py-3 text-gray-600">{user.phone}</td>
                    <td className="px-4 py-3 text-gray-500">{user.joined}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        user.plan === 'Premium' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {user.plan}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`flex items-center gap-1.5 w-fit px-2 py-0.5 rounded-full text-xs font-medium ${
                        user.status === 'Active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-600'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          user.status === 'Active' ? 'bg-green-500' : 'bg-red-400'
                        }`} />
                        {user.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-gray-100 text-xs text-gray-400">
          Showing {filtered.length} of {usersData.length} users
        </div>
      </div>
    </div>
  );
};

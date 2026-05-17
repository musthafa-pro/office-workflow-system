import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search, Users, Mail, Phone, Building2, Shield,
  MoreHorizontal, CheckCircle2
} from 'lucide-react';
import { users, departments } from '../data/mockData';
import { roleConfig } from '../utils/helpers';

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [deptFilter, setDeptFilter] = useState('all');

  const filteredUsers = users.filter(user => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!user.name.toLowerCase().includes(q) && !user.email.toLowerCase().includes(q)) return false;
    }
    if (roleFilter !== 'all' && user.role !== roleFilter) return false;
    if (deptFilter !== 'all' && user.department !== deptFilter) return false;
    return true;
  });

  const roles = ['all', 'super_admin', 'admin', 'manager', 'team_leader', 'employee'];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Team Members</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your team and view member details</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-2 bg-emerald-50 rounded-xl">
            <CheckCircle2 size={14} className="text-emerald-500" />
            <span className="text-xs font-medium text-emerald-700">{users.filter(u => u.isActive).length} Active</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-50 rounded-xl">
            <Users size={14} className="text-slate-500" />
            <span className="text-xs font-medium text-slate-700">{users.length} Total</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
        >
          <option value="all">All Roles</option>
          {roles.filter(r => r !== 'all').map(r => (
            <option key={r} value={r}>{r.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</option>
          ))}
        </select>
        <select
          value={deptFilter}
          onChange={(e) => setDeptFilter(e.target.value)}
          className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
        >
          <option value="all">All Departments</option>
          {departments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
        </select>
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredUsers.map((user, index) => {
          const rConfig = roleConfig[user.role];


          return (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl p-5 border border-slate-200 hover:shadow-md transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white font-bold text-sm">
                    {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800">{user.name}</h3>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-medium ${rConfig.bg} ${rConfig.color}`}>
                      {rConfig.label}
                    </span>
                  </div>
                </div>
                <div className={`w-2 h-2 rounded-full ${user.isActive ? 'bg-emerald-400' : 'bg-slate-300'}`} />
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <Mail size={12} className="text-slate-400 shrink-0" />
                  <span className="text-xs text-slate-500 truncate">{user.email}</span>
                </div>
                {user.phone && (
                  <div className="flex items-center gap-2">
                    <Phone size={12} className="text-slate-400 shrink-0" />
                    <span className="text-xs text-slate-500">{user.phone}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Building2 size={12} className="text-slate-400 shrink-0" />
                  <span className="text-xs text-slate-500">{user.department}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={12} className="text-slate-400 shrink-0" />
                  <span className="text-xs text-slate-500">{user.team}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield size={12} className="text-slate-400 shrink-0" />
                  <span className="text-xs text-slate-500">Joined {new Date(user.joinDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className={`text-[10px] font-medium ${user.isActive ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {user.isActive ? 'Active' : 'Inactive'}
                </span>
                <button className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors opacity-0 group-hover:opacity-100">
                  <MoreHorizontal size={14} className="text-slate-400" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredUsers.length === 0 && (
        <div className="py-16 text-center">
          <Users size={40} className="text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">No users found</p>
          <p className="text-sm text-slate-400 mt-1">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
}

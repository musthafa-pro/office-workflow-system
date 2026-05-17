import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Filter, Plus, SlidersHorizontal, X,
  Grid3X3, List, ArrowUpDown, MoreHorizontal, Eye, Edit2, Trash2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { departments, users, teams } from '../data/mockData';
import { priorityConfig, statusConfig, typeConfig, isOverdue, formatDate, getDaysUntilDue } from '../utils/helpers';
import type { TaskStatus, TaskPriority, TaskType } from '../types';
import TaskDetailModal from '../components/tasks/TaskDetailModal';
import CreateTaskModal from '../components/tasks/CreateTaskModal';

const statusOptions: { value: TaskStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All Statuses' },
  { value: 'pending', label: 'Pending' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'delayed', label: 'Delayed' },
  { value: 'waiting', label: 'Waiting' },
  { value: 'cancelled', label: 'Cancelled' },
];

const priorityOptions: { value: TaskPriority | 'all'; label: string }[] = [
  { value: 'all', label: 'All Priorities' },
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'emergency', label: 'Emergency' },
];

const typeOptions: { value: TaskType | 'all'; label: string }[] = [
  { value: 'all', label: 'All Types' },
  { value: 'personal', label: 'Personal' },
  { value: 'team', label: 'Team' },
  { value: 'recurring', label: 'Recurring' },
  { value: 'emergency', label: 'Emergency' },
];

export default function Tasks() {
  const [searchParams] = useSearchParams();
  const { tasks, filters, setFilters, deleteTask, currentUser } = useApp();
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'dueDate' | 'priority' | 'created' | 'progress'>('dueDate');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [taskMenuOpen, setTaskMenuOpen] = useState<string | null>(null);

  // Apply URL filters
  const urlFilter = searchParams.get('filter');
  const effectiveFilters = useMemo(() => {
    let f = { ...filters };
    if (urlFilter === 'my') {
      f.assignedTo = currentUser.id;
    } else if (urlFilter === 'overdue') {
      f.overdue = true;
    } else if (urlFilter === 'today') {
      const today = new Date().toISOString().split('T')[0];
      f.dateFrom = today;
      f.dateTo = today;
    } else if (urlFilter === 'upcoming') {
      const today = new Date().toISOString().split('T')[0];
      const nextWeek = new Date();
      nextWeek.setDate(nextWeek.getDate() + 7);
      f.dateFrom = today;
      f.dateTo = nextWeek.toISOString().split('T')[0];
    }
    return f;
  }, [filters, urlFilter, currentUser.id]);

  const filteredTasks = useMemo(() => {
    let result = tasks.filter(task => {
      if (effectiveFilters.search) {
        const searchLower = effectiveFilters.search.toLowerCase();
        const matchesSearch =
          task.title.toLowerCase().includes(searchLower) ||
          task.description.toLowerCase().includes(searchLower) ||
          task.tags.some(t => t.toLowerCase().includes(searchLower));
        if (!matchesSearch) return false;
      }
      if (effectiveFilters.status !== 'all' && task.status !== effectiveFilters.status) return false;
      if (effectiveFilters.priority !== 'all' && task.priority !== effectiveFilters.priority) return false;
      if (effectiveFilters.type !== 'all' && task.type !== effectiveFilters.type) return false;
      if (effectiveFilters.department && task.department !== effectiveFilters.department) return false;
      if (effectiveFilters.team && task.team !== effectiveFilters.team) return false;
      if (effectiveFilters.assignedTo && !task.assignedTo.includes(effectiveFilters.assignedTo)) return false;
      if (effectiveFilters.assignedBy && task.assignedBy !== effectiveFilters.assignedBy) return false;
      if (effectiveFilters.dateFrom && new Date(task.dueDate) < new Date(effectiveFilters.dateFrom)) return false;
      if (effectiveFilters.dateTo && new Date(task.dueDate) > new Date(effectiveFilters.dateTo)) return false;
      if (effectiveFilters.overdue) {
        if (task.status === 'completed' || task.status === 'cancelled') return false;
        if (new Date(task.dueDate) >= new Date(new Date().setHours(0, 0, 0, 0))) return false;
      }
      return true;
    });

    result.sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'dueDate':
          comparison = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
          break;
        case 'priority':
          const priorityOrder = { emergency: 0, high: 1, medium: 2, low: 3 };
          comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
          break;
        case 'created':
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          break;
        case 'progress':
          comparison = a.progress - b.progress;
          break;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [tasks, effectiveFilters, sortBy, sortOrder]);

  const activeFilterCount = Object.entries(effectiveFilters).filter(([key, value]) => {
    if (key === 'search') return !!value;
    if (key === 'status' || key === 'priority' || key === 'type') return value !== 'all';
    if (key === 'overdue') return value === true;
    return !!value;
  }).length;

  const clearFilters = () => {
    setFilters({
      search: '', status: 'all', priority: 'all', type: 'all',
      department: '', team: '', assignedTo: '', assignedBy: '',
      dateFrom: '', dateTo: '', overdue: false, tags: [],
    });
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tasks</h1>
          <p className="text-sm text-slate-500 mt-1">Manage and track all your tasks in one place</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm hover:shadow-md"
        >
          <Plus size={16} />
          New Task
        </button>
      </div>

      {/* Toolbar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={effectiveFilters.search}
              onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
              placeholder="Search tasks by title, description, or tags..."
              className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Quick filters */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                showFilters || activeFilterCount > 0
                  ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <SlidersHorizontal size={16} />
              Filters
              {activeFilterCount > 0 && (
                <span className="bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Sort */}
            <div className="relative group">
              <button className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all">
                <ArrowUpDown size={16} />
                <span className="hidden sm:inline">Sort</span>
              </button>
              <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
                {[
                  { key: 'dueDate' as const, label: 'Due Date' },
                  { key: 'priority' as const, label: 'Priority' },
                  { key: 'created' as const, label: 'Created Date' },
                  { key: 'progress' as const, label: 'Progress' },
                ].map(opt => (
                  <button
                    key={opt.key}
                    onClick={() => {
                      if (sortBy === opt.key) {
                        setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
                      } else {
                        setSortBy(opt.key);
                        setSortOrder('asc');
                      }
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 transition-colors ${
                      sortBy === opt.key ? 'text-indigo-600 font-medium bg-indigo-50/50' : 'text-slate-600'
                    }`}
                  >
                    {opt.label} {sortBy === opt.key && (sortOrder === 'asc' ? '↑' : '↓')}
                  </button>
                ))}
              </div>
            </div>

            {/* View toggle */}
            <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setViewMode('list')}
                className={`p-2.5 transition-colors ${viewMode === 'list' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <List size={16} />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2.5 transition-colors ${viewMode === 'grid' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <Grid3X3 size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Expanded Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Status</label>
                  <select
                    value={effectiveFilters.status}
                    onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value as TaskStatus | 'all' }))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  >
                    {statusOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Priority</label>
                  <select
                    value={effectiveFilters.priority}
                    onChange={(e) => setFilters(prev => ({ ...prev, priority: e.target.value as TaskPriority | 'all' }))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  >
                    {priorityOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Type</label>
                  <select
                    value={effectiveFilters.type}
                    onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value as TaskType | 'all' }))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  >
                    {typeOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Department</label>
                  <select
                    value={effectiveFilters.department}
                    onChange={(e) => setFilters(prev => ({ ...prev, department: e.target.value }))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  >
                    <option value="">All Departments</option>
                    {departments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Team</label>
                  <select
                    value={effectiveFilters.team}
                    onChange={(e) => setFilters(prev => ({ ...prev, team: e.target.value }))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  >
                    <option value="">All Teams</option>
                    {teams.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Assigned To</label>
                  <select
                    value={effectiveFilters.assignedTo}
                    onChange={(e) => setFilters(prev => ({ ...prev, assignedTo: e.target.value }))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  >
                    <option value="">All Users</option>
                    {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Date From</label>
                  <input
                    type="date"
                    value={effectiveFilters.dateFrom}
                    onChange={(e) => setFilters(prev => ({ ...prev, dateFrom: e.target.value }))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Date To</label>
                  <input
                    type="date"
                    value={effectiveFilters.dateTo}
                    onChange={(e) => setFilters(prev => ({ ...prev, dateTo: e.target.value }))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={effectiveFilters.overdue}
                    onChange={(e) => setFilters(prev => ({ ...prev, overdue: e.target.checked }))}
                    className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-sm text-slate-600">Show only overdue tasks</span>
                </label>
                <button
                  onClick={clearFilters}
                  className="text-sm text-slate-500 hover:text-slate-700 font-medium flex items-center gap-1"
                >
                  <X size={14} />
                  Clear all filters
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Showing <span className="font-semibold text-slate-700">{filteredTasks.length}</span> of <span className="font-semibold text-slate-700">{tasks.length}</span> tasks
        </p>
      </div>

      {/* Task List */}
      {viewMode === 'list' ? (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Task</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3 hidden lg:table-cell">Status</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3 hidden md:table-cell">Priority</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3 hidden xl:table-cell">Assignees</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3 hidden md:table-cell">Due Date</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3 hidden sm:table-cell">Progress</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTasks.map((task) => {
                  const pConfig = priorityConfig[task.priority];
                  const sConfig = statusConfig[task.status];
                  const tConfig = typeConfig[task.type];
                  const overdue = isOverdue(task);
                  const daysLeft = getDaysUntilDue(task.dueDate);
                  const assigneeNames = task.assignedTo.map(id => users.find(u => u.id === id)?.name || 'Unknown').slice(0, 2);

                  return (
                    <tr
                      key={task.id}
                      className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors group"
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-start gap-3">
                          <div className={`w-1 h-10 rounded-full shrink-0 mt-0.5`} style={{ backgroundColor: task.colorLabel }} />
                          <div className="min-w-0">
                            <button
                              onClick={() => setSelectedTaskId(task.id)}
                              className="text-sm font-medium text-slate-800 hover:text-indigo-700 transition-colors text-left truncate block"
                            >
                              {task.title}
                            </button>
                            <div className="flex items-center gap-2 mt-1 flex-wrap">
                              <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-medium ${tConfig.bg} ${tConfig.color}`}>
                                {tConfig.label}
                              </span>
                              <span className="text-[10px] text-slate-400">{task.department}</span>
                              {task.tags.slice(0, 2).map(tag => (
                                <span key={tag} className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">{tag}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 hidden lg:table-cell">
                        <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg font-medium ${sConfig.bg} ${sConfig.color}`}>
                          {sConfig.label}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 hidden md:table-cell">
                        <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg font-medium ${pConfig.bg} ${pConfig.color}`}>
                          {pConfig.label}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 hidden xl:table-cell">
                        <div className="flex items-center -space-x-2">
                          {assigneeNames.map((name, i) => (
                            <div
                              key={i}
                              className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-[10px] font-bold border-2 border-white"
                              title={name}
                            >
                              {name.split(' ').map(n => n[0]).join('').toUpperCase()}
                            </div>
                          ))}
                          {task.assignedTo.length > 2 && (
                            <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 text-[10px] font-bold border-2 border-white">
                              +{task.assignedTo.length - 2}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 hidden md:table-cell">
                        <div className={`text-xs font-medium ${overdue ? 'text-red-600' : daysLeft <= 2 ? 'text-amber-600' : 'text-slate-600'}`}>
                          {formatDate(task.dueDate)}
                        </div>
                        <div className={`text-[10px] ${overdue ? 'text-red-500' : daysLeft <= 2 ? 'text-amber-500' : 'text-slate-400'}`}>
                          {overdue ? `${Math.abs(daysLeft)}d overdue` : daysLeft === 0 ? 'Due today' : `${daysLeft}d left`}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 hidden sm:table-cell">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden max-w-[80px]">
                            <div
                              className={`h-full rounded-full transition-all ${
                                task.progress >= 80 ? 'bg-emerald-400' :
                                task.progress >= 50 ? 'bg-amber-400' : 'bg-blue-400'
                              }`}
                              style={{ width: `${task.progress}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-500 w-8">{task.progress}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="relative">
                          <button
                            onClick={() => setTaskMenuOpen(taskMenuOpen === task.id ? null : task.id)}
                            className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors opacity-0 group-hover:opacity-100"
                          >
                            <MoreHorizontal size={16} className="text-slate-400" />
                          </button>
                          {taskMenuOpen === task.id && (
                            <div className="absolute right-0 top-full mt-1 w-40 bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden z-10">
                              <button
                                onClick={() => { setSelectedTaskId(task.id); setTaskMenuOpen(null); }}
                                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 transition-colors"
                              >
                                <Eye size={14} /> View Details
                              </button>
                              <button
                                onClick={() => { setTaskMenuOpen(null); }}
                                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 transition-colors"
                              >
                                <Edit2 size={14} /> Edit Task
                              </button>
                              <button
                                onClick={() => { deleteTask(task.id); setTaskMenuOpen(null); }}
                                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                              >
                                <Trash2 size={14} /> Delete
                              </button>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filteredTasks.length === 0 && (
            <div className="py-16 text-center">
              <Filter size={40} className="text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 font-medium">No tasks found</p>
              <p className="text-sm text-slate-400 mt-1">Try adjusting your filters</p>
            </div>
          )}
        </div>
      ) : (
        /* Grid View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTasks.map((task) => {
            const pConfig = priorityConfig[task.priority];
            const sConfig = statusConfig[task.status];
            const overdue = isOverdue(task);
            const daysLeft = getDaysUntilDue(task.dueDate);

            return (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl p-5 border border-slate-200 hover:shadow-md transition-all cursor-pointer group"
                onClick={() => setSelectedTaskId(task.id)}
              >
                <div className="flex items-start justify-between mb-3">
                  <span className={`text-[10px] px-2 py-0.5 rounded-md font-medium ${pConfig.bg} ${pConfig.color}`}>
                    {pConfig.label}
                  </span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-md font-medium ${sConfig.bg} ${sConfig.color}`}>
                    {sConfig.label}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-slate-800 group-hover:text-indigo-700 transition-colors line-clamp-2 mb-2">
                  {task.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2 mb-3">{task.description}</p>
                <div className="flex items-center gap-2 mb-3">
                  {task.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-[10px] text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center -space-x-2">
                    {task.assignedTo.slice(0, 3).map((id, i) => {
                      const user = users.find(u => u.id === id);
                      return (
                        <div
                          key={i}
                          className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-[8px] font-bold border-2 border-white"
                          title={user?.name}
                        >
                          {user?.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                        </div>
                      );
                    })}
                  </div>
                  <span className={`text-xs font-medium ${overdue ? 'text-red-600' : daysLeft <= 2 ? 'text-amber-600' : 'text-slate-500'}`}>
                    {overdue ? `${Math.abs(daysLeft)}d overdue` : `${daysLeft}d left`}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${task.progress >= 80 ? 'bg-emerald-400' : task.progress >= 50 ? 'bg-amber-400' : 'bg-blue-400'}`}
                      style={{ width: `${task.progress}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-500">{task.progress}%</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Modals */}
      {selectedTaskId && (
        <TaskDetailModal taskId={selectedTaskId} onClose={() => setSelectedTaskId(null)} />
      )}
      {showCreateModal && (
        <CreateTaskModal onClose={() => setShowCreateModal(false)} />
      )}
    </div>
  );
}

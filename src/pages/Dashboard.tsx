import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BarChart3, CheckCircle2, Clock, AlertTriangle,
  Flame, Calendar, TrendingUp, Activity, ArrowRight,
  Zap
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import StatCard from '../components/dashboard/StatCard';
import { useApp } from '../context/AppContext';
import {
  getDashboardStats, getDepartmentStats, getPriorityStats,
  getWeeklyActivity, getTeamPerformance, tasks
} from '../data/mockData';
import { isOverdue, isDueToday, formatDate, getDaysUntilDue, priorityConfig, statusConfig } from '../utils/helpers';

const COLORS = ['#6366f1', '#3b82f6', '#ec4899', '#f59e0b', '#10b981', '#8b5cf6', '#ef4444'];

export default function Dashboard() {
  const navigate = useNavigate();
  const { setFilters } = useApp();
  const stats = getDashboardStats();
  const deptStats = getDepartmentStats();
  const priorityStats = getPriorityStats();
  const weeklyActivity = getWeeklyActivity();
  const teamPerf = getTeamPerformance();

  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 5);

  const upcomingTasks = tasks
    .filter(t => t.status !== 'completed' && t.status !== 'cancelled' && getDaysUntilDue(t.dueDate) >= 0)
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 5);

  const handleFilter = (filterType: string, value: string) => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
    navigate('/tasks');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Welcome back! Here's what's happening in your workspace.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Tasks"
          value={stats.totalTasks}
          subtitle="Across all departments"
          icon={<BarChart3 size={20} />}
          iconBg="bg-indigo-50"
          iconColor="text-indigo-600"
          trend={{ value: 12, label: 'vs last week' }}
          delay={0}
          onClick={() => handleFilter('status', 'all')}
        />
        <StatCard
          title="Pending Tasks"
          value={stats.pendingTasks}
          subtitle="Awaiting action"
          icon={<Clock size={20} />}
          iconBg="bg-amber-50"
          iconColor="text-amber-600"
          trend={{ value: -5, label: 'vs last week' }}
          delay={0.1}
          onClick={() => handleFilter('status', 'pending')}
        />
        <StatCard
          title="Overdue Tasks"
          value={stats.overdueTasks}
          subtitle="Requires immediate attention"
          icon={<AlertTriangle size={20} />}
          iconBg="bg-red-50"
          iconColor="text-red-600"
          trend={{ value: 8, label: 'vs last week' }}
          delay={0.2}
          onClick={() => { setFilters(prev => ({ ...prev, overdue: true })); navigate('/tasks'); }}
        />
        <StatCard
          title="Completed"
          value={`${stats.completionRate}%`}
          subtitle={`${stats.completedTasks} tasks done`}
          icon={<CheckCircle2 size={20} />}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
          trend={{ value: 15, label: 'vs last week' }}
          delay={0.3}
          onClick={() => handleFilter('status', 'completed')}
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-white rounded-2xl p-4 border border-slate-200"
        >
          <div className="flex items-center gap-2 mb-2">
            <Flame size={16} className="text-red-500" />
            <span className="text-xs font-medium text-slate-500">Emergency</span>
          </div>
          <p className="text-xl font-bold text-slate-900">{stats.emergencyTasks}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-4 border border-slate-200"
        >
          <div className="flex items-center gap-2 mb-2">
            <Calendar size={16} className="text-blue-500" />
            <span className="text-xs font-medium text-slate-500">Due Today</span>
          </div>
          <p className="text-xl font-bold text-slate-900">{stats.tasksDueToday}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="bg-white rounded-2xl p-4 border border-slate-200"
        >
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={16} className="text-emerald-500" />
            <span className="text-xs font-medium text-slate-500">Completion Rate</span>
          </div>
          <p className="text-xl font-bold text-slate-900">{stats.completionRate}%</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl p-4 border border-slate-200"
        >
          <div className="flex items-center gap-2 mb-2">
            <Zap size={16} className="text-amber-500" />
            <span className="text-xs font-medium text-slate-500">Avg. Completion</span>
          </div>
          <p className="text-xl font-bold text-slate-900">{stats.avgCompletionTime} days</p>
        </motion.div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="bg-white rounded-2xl p-5 border border-slate-200 lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Weekly Activity</h3>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                <span className="text-slate-500">Created</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-slate-500">Completed</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyActivity} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                cursor={{ fill: '#f8fafc' }}
              />
              <Bar dataKey="created" fill="#6366f1" radius={[6, 6, 0, 0]} maxBarSize={32} />
              <Bar dataKey="completed" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Priority Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl p-5 border border-slate-200"
        >
          <h3 className="font-semibold text-slate-800 mb-4">Priority Distribution</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={priorityStats}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={4}
                dataKey="count"
                nameKey="priority"
              >
                {priorityStats.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {priorityStats.map((p, i) => (
              <div key={p.priority} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                <span className="text-xs text-slate-500 capitalize">{p.priority}</span>
                <span className="text-xs font-semibold text-slate-700 ml-auto">{p.count}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Department Stats & Team Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="bg-white rounded-2xl p-5 border border-slate-200"
        >
          <h3 className="font-semibold text-slate-800 mb-4">Department Overview</h3>
          <div className="space-y-3">
            {deptStats.map((dept) => (
              <div key={dept.department} className="flex items-center gap-3">
                <div className="w-28 shrink-0">
                  <p className="text-sm font-medium text-slate-700 truncate">{dept.department}</p>
                </div>
                <div className="flex-1 h-8 bg-slate-100 rounded-lg overflow-hidden flex">
                  {dept.total > 0 && (
                    <>
                      <div
                        className="bg-emerald-400 h-full"
                        style={{ width: `${(dept.completed / dept.total) * 100}%` }}
                      />
                      <div
                        className="bg-amber-400 h-full"
                        style={{ width: `${(dept.pending / dept.total) * 100}%` }}
                      />
                      <div
                        className="bg-red-400 h-full"
                        style={{ width: `${(dept.overdue / dept.total) * 100}%` }}
                      />
                    </>
                  )}
                </div>
                <div className="w-12 text-right">
                  <span className="text-sm font-semibold text-slate-700">{dept.total}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-4 pt-3 border-t border-slate-100">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span className="text-xs text-slate-500">Completed</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="text-xs text-slate-500">Pending</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="text-xs text-slate-500">Overdue</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-2xl p-5 border border-slate-200"
        >
          <h3 className="font-semibold text-slate-800 mb-4">Team Performance</h3>
          <div className="space-y-3">
            {teamPerf.slice(0, 6).map((team) => (
              <div key={team.team} className="flex items-center gap-3">
                <div className="w-32 shrink-0">
                  <p className="text-sm font-medium text-slate-700 truncate">{team.team}</p>
                  <p className="text-[10px] text-slate-400">{team.memberCount} members</p>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-500">{team.tasksCompleted}/{team.tasksAssigned} done</span>
                    <span className="text-xs font-semibold text-slate-700">{team.completionRate}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${team.completionRate}%` }}
                      transition={{ duration: 1, delay: 0.8 }}
                      className={`h-full rounded-full ${
                        team.completionRate >= 80 ? 'bg-emerald-400' :
                        team.completionRate >= 50 ? 'bg-amber-400' : 'bg-red-400'
                      }`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Tasks Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Tasks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
          className="bg-white rounded-2xl p-5 border border-slate-200"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Recently Updated</h3>
            <button
              onClick={() => navigate('/tasks')}
              className="text-xs text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1"
            >
              View All <ArrowRight size={12} />
            </button>
          </div>
          <div className="space-y-2">
            {recentTasks.map((task) => {
              const pConfig = priorityConfig[task.priority];
              const sConfig = statusConfig[task.status];
              return (
                <button
                  key={task.id}
                  onClick={() => navigate(`/tasks/${task.id}`)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors text-left group"
                >
                  <div className={`w-1 h-10 rounded-full shrink-0`} style={{ backgroundColor: task.colorLabel }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate group-hover:text-indigo-700 transition-colors">{task.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-medium ${pConfig.bg} ${pConfig.color}`}>
                        {pConfig.label}
                      </span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-medium ${sConfig.bg} ${sConfig.color}`}>
                        {sConfig.label}
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-slate-400">{formatDate(task.dueDate)}</p>
                    <div className="flex items-center gap-1 mt-0.5 justify-end">
                      <Activity size={10} className="text-slate-400" />
                      <span className="text-[10px] text-slate-400">{task.progress}%</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Upcoming Deadlines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white rounded-2xl p-5 border border-slate-200"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Upcoming Deadlines</h3>
            <button
              onClick={() => { setFilters(prev => ({ ...prev, status: 'pending' })); navigate('/tasks'); }}
              className="text-xs text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1"
            >
              View All <ArrowRight size={12} />
            </button>
          </div>
          <div className="space-y-2">
            {upcomingTasks.map((task) => {
              const daysLeft = getDaysUntilDue(task.dueDate);
              const isOver = isOverdue(task);
              const isToday = isDueToday(task);
              return (
                <button
                  key={task.id}
                  onClick={() => navigate(`/tasks/${task.id}`)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors text-left group"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isOver ? 'bg-red-50' : isToday ? 'bg-amber-50' : 'bg-blue-50'
                  }`}>
                    {isOver ? (
                      <AlertTriangle size={18} className="text-red-500" />
                    ) : isToday ? (
                      <Clock size={18} className="text-amber-500" />
                    ) : (
                      <Calendar size={18} className="text-blue-500" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate group-hover:text-indigo-700 transition-colors">{task.title}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{task.department} · {task.team}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className={`text-xs font-semibold ${
                      isOver ? 'text-red-600' : isToday ? 'text-amber-600' : 'text-slate-600'
                    }`}>
                      {isOver ? `${Math.abs(daysLeft)}d overdue` : isToday ? 'Due today' : `${daysLeft}d left`}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{formatDate(task.dueDate)}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, Legend
} from 'recharts';
import {
  TrendingUp, Clock, Target, Zap, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import {
  getDashboardStats, getDepartmentStats, getPriorityStats,
  getWeeklyActivity, getTeamPerformance, tasks
} from '../data/mockData';
import { priorityConfig } from '../utils/helpers';



export default function Analytics() {
  const stats = getDashboardStats();
  const deptStats = getDepartmentStats();
  const priorityStats = getPriorityStats();
  const weeklyActivity = getWeeklyActivity();
  const teamPerf = getTeamPerformance();

  const statusData = [
    { name: 'Pending', value: tasks.filter(t => t.status === 'pending').length, color: '#94a3b8' },
    { name: 'In Progress', value: tasks.filter(t => t.status === 'in_progress').length, color: '#3b82f6' },
    { name: 'Completed', value: tasks.filter(t => t.status === 'completed').length, color: '#10b981' },
    { name: 'Delayed', value: tasks.filter(t => t.status === 'delayed').length, color: '#ef4444' },
    { name: 'Waiting', value: tasks.filter(t => t.status === 'waiting').length, color: '#8b5cf6' },
    { name: 'Cancelled', value: tasks.filter(t => t.status === 'cancelled').length, color: '#cbd5e1' },
  ].filter(d => d.value > 0);

  const completionTrend = [
    { week: 'W1', completed: 12, target: 15 },
    { week: 'W2', completed: 18, target: 15 },
    { week: 'W3', completed: 14, target: 15 },
    { week: 'W4', completed: 22, target: 20 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
        <p className="text-sm text-slate-500 mt-1">Deep insights into team productivity and task performance</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Tasks Created', value: stats.totalTasks, change: 12, icon: <TrendingUp size={18} /> },
          { label: 'Avg. Completion', value: `${stats.avgCompletionTime}d`, change: -8, icon: <Clock size={18} /> },
          { label: 'On-Time Rate', value: '87%', change: 5, icon: <Target size={18} /> },
          { label: 'Productivity', value: '92%', change: 3, icon: <Zap size={18} /> },
        ].map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-2xl p-5 border border-slate-200"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-slate-500">{kpi.label}</span>
              <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                {kpi.icon}
              </div>
            </div>
            <p className="text-2xl font-bold text-slate-900">{kpi.value}</p>
            <div className="flex items-center gap-1 mt-2">
              {kpi.change >= 0 ? (
                <ArrowUpRight size={14} className="text-emerald-500" />
              ) : (
                <ArrowDownRight size={14} className="text-red-500" />
              )}
              <span className={`text-xs font-semibold ${kpi.change >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                {kpi.change >= 0 ? '+' : ''}{kpi.change}%
              </span>
              <span className="text-xs text-slate-400">vs last month</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-5 border border-slate-200"
        >
          <h3 className="font-semibold text-slate-800 mb-4">Task Activity (Last 7 Days)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyActivity} barGap={6}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                cursor={{ fill: '#f8fafc' }}
              />
              <Legend iconType="circle" iconSize={8} />
              <Bar dataKey="created" name="Created" fill="#6366f1" radius={[6, 6, 0, 0]} maxBarSize={28} />
              <Bar dataKey="completed" name="Completed" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={28} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Status Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl p-5 border border-slate-200"
        >
          <h3 className="font-semibold text-slate-800 mb-4">Status Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
                nameKey="name"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
              />
              <Legend iconType="circle" iconSize={8} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Completion Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl p-5 border border-slate-200"
        >
          <h3 className="font-semibold text-slate-800 mb-4">Completion Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={completionTrend}>
              <defs>
                <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
              />
              <Legend iconType="circle" iconSize={8} />
              <Area type="monotone" dataKey="completed" name="Completed" stroke="#6366f1" fill="url(#colorCompleted)" strokeWidth={2} />
              <Area type="monotone" dataKey="target" name="Target" stroke="#10b981" fill="transparent" strokeWidth={2} strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Priority Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-2xl p-5 border border-slate-200"
        >
          <h3 className="font-semibold text-slate-800 mb-4">Priority Breakdown</h3>
          <div className="space-y-4">
            {priorityStats.map((p) => {
              const config = priorityConfig[p.priority];
              const completionRate = p.count > 0 ? Math.round((p.completed / p.count) * 100) : 0;
              return (
                <div key={p.priority}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded-md font-medium ${config.bg} ${config.color}`}>
                        {config.label}
                      </span>
                      <span className="text-sm font-semibold text-slate-700">{p.count}</span>
                    </div>
                    <span className="text-xs text-slate-400">{completionRate}% completed</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${completionRate}%` }}
                      transition={{ duration: 1, delay: 0.8 }}
                      className="h-full rounded-full bg-indigo-400"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Department & Team Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white rounded-2xl p-5 border border-slate-200"
        >
          <h3 className="font-semibold text-slate-800 mb-4">Department Performance</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase py-2">Department</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase py-2">Total</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase py-2">Done</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase py-2">Rate</th>
                </tr>
              </thead>
              <tbody>
                {deptStats.map(dept => {
                  const rate = dept.total > 0 ? Math.round((dept.completed / dept.total) * 100) : 0;
                  return (
                    <tr key={dept.department} className="border-b border-slate-50 last:border-0">
                      <td className="py-2.5 text-sm text-slate-700">{dept.department}</td>
                      <td className="py-2.5 text-sm text-slate-700 text-right">{dept.total}</td>
                      <td className="py-2.5 text-sm text-slate-700 text-right">{dept.completed}</td>
                      <td className="py-2.5 text-right">
                        <span className={`text-xs font-semibold ${rate >= 80 ? 'text-emerald-600' : rate >= 50 ? 'text-amber-600' : 'text-red-600'}`}>
                          {rate}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="bg-white rounded-2xl p-5 border border-slate-200"
        >
          <h3 className="font-semibold text-slate-800 mb-4">Team Performance</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase py-2">Team</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase py-2">Tasks</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase py-2">Done</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase py-2">Rate</th>
                </tr>
              </thead>
              <tbody>
                {teamPerf.slice(0, 8).map(team => (
                  <tr key={team.team} className="border-b border-slate-50 last:border-0">
                    <td className="py-2.5 text-sm text-slate-700">{team.team}</td>
                    <td className="py-2.5 text-sm text-slate-700 text-right">{team.tasksAssigned}</td>
                    <td className="py-2.5 text-sm text-slate-700 text-right">{team.tasksCompleted}</td>
                    <td className="py-2.5 text-right">
                      <span className={`text-xs font-semibold ${team.completionRate >= 80 ? 'text-emerald-600' : team.completionRate >= 50 ? 'text-amber-600' : 'text-red-600'}`}>
                        {team.completionRate}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

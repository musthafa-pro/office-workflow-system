import type { TaskPriority, TaskStatus } from '../types';

export const priorityConfig: Record<TaskPriority, { label: string; color: string; bg: string; border: string }> = {
  low: { label: 'Low', color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200' },
  medium: { label: 'Medium', color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200' },
  high: { label: 'High', color: 'text-orange-700', bg: 'bg-orange-50', border: 'border-orange-200' },
  emergency: { label: 'Emergency', color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200' },
};

export const statusConfig: Record<TaskStatus, { label: string; color: string; bg: string; border: string; icon: string }> = {
  pending: { label: 'Pending', color: 'text-slate-700', bg: 'bg-slate-50', border: 'border-slate-200', icon: 'circle' },
  in_progress: { label: 'In Progress', color: 'text-blue-700', bg: 'bg-blue-50', border: 'border-blue-200', icon: 'loader' },
  completed: { label: 'Completed', color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200', icon: 'check-circle' },
  delayed: { label: 'Delayed', color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200', icon: 'alert-circle' },
  cancelled: { label: 'Cancelled', color: 'text-gray-700', bg: 'bg-gray-50', border: 'border-gray-200', icon: 'x-circle' },
  waiting: { label: 'Waiting', color: 'text-purple-700', bg: 'bg-purple-50', border: 'border-purple-200', icon: 'clock' },
};

export const typeConfig: Record<string, { label: string; color: string; bg: string }> = {
  personal: { label: 'Personal', color: 'text-indigo-700', bg: 'bg-indigo-50' },
  team: { label: 'Team', color: 'text-blue-700', bg: 'bg-blue-50' },
  recurring: { label: 'Recurring', color: 'text-teal-700', bg: 'bg-teal-50' },
  emergency: { label: 'Emergency', color: 'text-red-700', bg: 'bg-red-50' },
};

export const roleConfig: Record<string, { label: string; color: string; bg: string }> = {
  super_admin: { label: 'Super Admin', color: 'text-violet-700', bg: 'bg-violet-50' },
  admin: { label: 'Admin', color: 'text-indigo-700', bg: 'bg-indigo-50' },
  manager: { label: 'Manager', color: 'text-blue-700', bg: 'bg-blue-50' },
  team_leader: { label: 'Team Leader', color: 'text-teal-700', bg: 'bg-teal-50' },
  employee: { label: 'Employee', color: 'text-slate-700', bg: 'bg-slate-50' },
};

export function isOverdue(task: { dueDate: string; status: string; completedDate?: string }): boolean {
  if (task.status === 'completed' || task.status === 'cancelled') return false;
  return new Date(task.dueDate) < new Date(new Date().setHours(0, 0, 0, 0));
}

export function isDueToday(task: { dueDate: string; status: string }): boolean {
  if (task.status === 'completed' || task.status === 'cancelled') return false;
  const today = new Date().toISOString().split('T')[0];
  return task.dueDate === today;
}

export function getDaysUntilDue(dueDate: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate);
  due.setHours(0, 0, 0, 0);
  const diff = due.getTime() - today.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatDateTime(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(dateStr);
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function getAvatarColor(name: string): string {
  const colors = ['#6366f1', '#3b82f6', '#ec4899', '#f59e0b', '#10b981', '#8b5cf6', '#ef4444', '#06b6d4'];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

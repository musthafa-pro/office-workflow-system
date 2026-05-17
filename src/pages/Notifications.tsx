import { motion } from 'framer-motion';
import {
  Bell, CheckCheck, UserPlus, Clock, AlertTriangle,
  MessageSquare, CheckCircle2, RefreshCw
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatRelativeTime } from '../utils/helpers';

const notificationIcons: Record<string, { icon: React.ReactNode; bg: string; color: string }> = {
  task_assigned: { icon: <UserPlus size={16} />, bg: 'bg-blue-50', color: 'text-blue-600' },
  due_today: { icon: <Clock size={16} />, bg: 'bg-amber-50', color: 'text-amber-600' },
  overdue: { icon: <AlertTriangle size={16} />, bg: 'bg-red-50', color: 'text-red-600' },
  reminder: { icon: <Clock size={16} />, bg: 'bg-purple-50', color: 'text-purple-600' },
  task_updated: { icon: <RefreshCw size={16} />, bg: 'bg-emerald-50', color: 'text-emerald-600' },
  task_completed: { icon: <CheckCircle2 size={16} />, bg: 'bg-emerald-50', color: 'text-emerald-600' },
  comment_added: { icon: <MessageSquare size={16} />, bg: 'bg-indigo-50', color: 'text-indigo-600' },
};

export default function NotificationsPage() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useApp();

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="space-y-5 max-w-3xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
          <p className="text-sm text-slate-500 mt-1">
            {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllNotificationsRead}
            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-50 text-indigo-700 rounded-xl text-sm font-medium hover:bg-indigo-100 transition-colors"
          >
            <CheckCheck size={16} />
            Mark all read
          </button>
        )}
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        {notifications.length === 0 ? (
          <div className="py-16 text-center">
            <Bell size={40} className="text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 font-medium">No notifications</p>
            <p className="text-sm text-slate-400 mt-1">You're all caught up!</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {notifications.map((notification, index) => {
              const config = notificationIcons[notification.type];
              return (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex items-start gap-4 px-5 py-4 hover:bg-slate-50 transition-colors cursor-pointer ${
                    !notification.isRead ? 'bg-indigo-50/20' : ''
                  }`}
                  onClick={() => markNotificationRead(notification.id)}
                >
                  <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                    <span className={config.color}>{config.icon}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium text-slate-800">{notification.title}</p>
                        <p className="text-sm text-slate-500 mt-0.5">{notification.message}</p>
                      </div>
                      {!notification.isRead && (
                        <div className="w-2 h-2 bg-indigo-500 rounded-full shrink-0 mt-1.5" />
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mt-1.5">{formatRelativeTime(notification.createdAt)}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Clock, Calendar, User, MessageSquare, Paperclip,
  Activity, Send, ChevronRight, AlertTriangle, CheckCircle2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { users } from '../../data/mockData';
import {
  priorityConfig, statusConfig, typeConfig,
  isOverdue, formatDate, formatRelativeTime, getDaysUntilDue
} from '../../utils/helpers';
import type { TaskStatus } from '../../types';

interface TaskDetailModalProps {
  taskId: string;
  onClose: () => void;
}

export default function TaskDetailModal({ taskId, onClose }: TaskDetailModalProps) {
  const { getTaskById, updateTask, addComment } = useApp();
  const task = getTaskById(taskId);
  const [commentText, setCommentText] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'comments' | 'activity' | 'attachments'>('overview');
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'auto'; };
  }, []);

  if (!task) return null;

  const overdue = isOverdue(task);
  const daysLeft = getDaysUntilDue(task.dueDate);
  const pConfig = priorityConfig[task.priority];
  const sConfig = statusConfig[task.status];
  const tConfig = typeConfig[task.type];
  const assigner = users.find(u => u.id === task.assignedBy);
  const assignees = task.assignedTo.map(id => users.find(u => u.id === id)).filter(Boolean);

  const handleStatusChange = (status: TaskStatus) => {
    const updates: Partial<typeof task> = { status };
    if (status === 'completed') {
      updates.completedDate = new Date().toISOString().split('T')[0];
      updates.progress = 100;
    }
    updateTask(task.id, updates);
    setShowStatusMenu(false);
  };

  const handleAddComment = () => {
    if (!commentText.trim()) return;
    addComment(task.id, commentText);
    setCommentText('');
  };

  const statusOptions: TaskStatus[] = ['pending', 'in_progress', 'completed', 'delayed', 'waiting', 'cancelled'];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
      >
        <motion.div
          ref={modalRef}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-100 flex items-start justify-between">
            <div className="flex-1 min-w-0 pr-4">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className={`text-[10px] px-2 py-0.5 rounded-md font-medium ${pConfig.bg} ${pConfig.color}`}>
                  {pConfig.label}
                </span>
                <span className={`text-[10px] px-2 py-0.5 rounded-md font-medium ${tConfig.bg} ${tConfig.color}`}>
                  {tConfig.label}
                </span>
                {overdue && (
                  <span className="text-[10px] px-2 py-0.5 rounded-md font-medium bg-red-50 text-red-600 flex items-center gap-1">
                    <AlertTriangle size={10} /> Overdue
                  </span>
                )}
              </div>
              <h2 className="text-lg font-bold text-slate-900">{task.title}</h2>
              <p className="text-sm text-slate-500 mt-1">{task.department} · {task.team}</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <button
                  onClick={() => setShowStatusMenu(!showStatusMenu)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium ${sConfig.bg} ${sConfig.color} hover:opacity-80 transition-opacity`}
                >
                  {sConfig.label}
                  <ChevronRight size={12} className={`transition-transform ${showStatusMenu ? 'rotate-90' : ''}`} />
                </button>
                {showStatusMenu && (
                  <div className="absolute right-0 top-full mt-1 w-40 bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden z-10">
                    {statusOptions.map(status => {
                      const config = statusConfig[status];
                      return (
                        <button
                          key={status}
                          onClick={() => handleStatusChange(status)}
                          className={`w-full text-left px-4 py-2 text-xs font-medium hover:bg-slate-50 transition-colors ${
                            task.status === status ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600'
                          }`}
                        >
                          {config.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <X size={18} className="text-slate-400" />
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="px-6 py-3 bg-slate-50/50 border-b border-slate-100">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-medium text-slate-500">Progress</span>
              <span className="text-xs font-semibold text-slate-700">{task.progress}%</span>
            </div>
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${task.progress}%` }}
                transition={{ duration: 0.5 }}
                className={`h-full rounded-full ${
                  task.progress >= 80 ? 'bg-emerald-400' :
                  task.progress >= 50 ? 'bg-amber-400' : 'bg-blue-400'
                }`}
              />
            </div>
          </div>

          {/* Tabs */}
          <div className="px-6 border-b border-slate-100">
            <div className="flex gap-1">
              {[
                { key: 'overview' as const, label: 'Overview', icon: <Activity size={14} /> },
                { key: 'comments' as const, label: `Comments (${task.comments.length})`, icon: <MessageSquare size={14} /> },
                { key: 'activity' as const, label: 'Activity', icon: <Clock size={14} /> },
                { key: 'attachments' as const, label: `Files (${task.attachments.length})`, icon: <Paperclip size={14} /> },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-1.5 px-4 py-3 text-xs font-medium border-b-2 transition-colors ${
                    activeTab === tab.key
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'overview' && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-sm font-semibold text-slate-800 mb-2">Description</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{task.description}</p>
                </div>

                {task.notes && (
                  <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
                    <h3 className="text-sm font-semibold text-amber-800 mb-1">Notes</h3>
                    <p className="text-sm text-amber-700">{task.notes}</p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <User size={14} className="text-slate-400" />
                      <span className="text-xs font-medium text-slate-500">Assigned By</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-[10px] font-bold">
                        {assigner?.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </div>
                      <span className="text-sm font-medium text-slate-700">{assigner?.name}</span>
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <User size={14} className="text-slate-400" />
                      <span className="text-xs font-medium text-slate-500">Assigned To</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {assignees.map((u, i) => (
                        <div key={i} className="flex items-center gap-1.5">
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-[10px] font-bold">
                            {u?.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                          </div>
                          <span className="text-sm text-slate-700">{u?.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-slate-50 rounded-xl p-3">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Calendar size={12} className="text-slate-400" />
                      <span className="text-[10px] font-medium text-slate-500 uppercase">Start Date</span>
                    </div>
                    <p className="text-sm font-medium text-slate-700">{formatDate(task.startDate)}</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-3">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Calendar size={12} className="text-slate-400" />
                      <span className="text-[10px] font-medium text-slate-500 uppercase">Due Date</span>
                    </div>
                    <p className={`text-sm font-medium ${overdue ? 'text-red-600' : daysLeft <= 2 ? 'text-amber-600' : 'text-slate-700'}`}>
                      {formatDate(task.dueDate)}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {overdue ? `${Math.abs(daysLeft)}d overdue` : daysLeft === 0 ? 'Due today' : `${daysLeft}d left`}
                    </p>
                  </div>
                  {task.reminderDate && (
                    <div className="bg-slate-50 rounded-xl p-3">
                      <div className="flex items-center gap-1.5 mb-1">
                        <Clock size={12} className="text-slate-400" />
                        <span className="text-[10px] font-medium text-slate-500 uppercase">Reminder</span>
                      </div>
                      <p className="text-sm font-medium text-slate-700">{formatDate(task.reminderDate)}</p>
                    </div>
                  )}
                  {task.completedDate && (
                    <div className="bg-slate-50 rounded-xl p-3">
                      <div className="flex items-center gap-1.5 mb-1">
                        <CheckCircle2 size={12} className="text-emerald-400" />
                        <span className="text-[10px] font-medium text-slate-500 uppercase">Completed</span>
                      </div>
                      <p className="text-sm font-medium text-emerald-600">{formatDate(task.completedDate)}</p>
                    </div>
                  )}
                </div>

                {task.tags.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800 mb-2">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {task.tags.map(tag => (
                        <span key={tag} className="text-xs px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'comments' && (
              <div className="space-y-4">
                {task.comments.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageSquare size={32} className="text-slate-300 mx-auto mb-2" />
                    <p className="text-sm text-slate-400">No comments yet</p>
                  </div>
                ) : (
                  task.comments.map(comment => (
                    <div key={comment.id} className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-[10px] font-bold shrink-0">
                        {comment.userName.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-semibold text-slate-800">{comment.userName}</span>
                          <span className="text-[10px] text-slate-400">{formatRelativeTime(comment.createdAt)}</span>
                        </div>
                        <p className="text-sm text-slate-600">{comment.content}</p>
                      </div>
                    </div>
                  ))
                )}

                {/* Add Comment */}
                <div className="flex gap-3 pt-4 border-t border-slate-100">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-[10px] font-bold shrink-0">
                    SM
                  </div>
                  <div className="flex-1 flex gap-2">
                    <input
                      type="text"
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
                      placeholder="Add a comment..."
                      className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                    <button
                      onClick={handleAddComment}
                      disabled={!commentText.trim()}
                      className="px-3 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send size={16} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'activity' && (
              <div className="space-y-3">
                {task.activity.length === 0 ? (
                  <div className="text-center py-8">
                    <Clock size={32} className="text-slate-300 mx-auto mb-2" />
                    <p className="text-sm text-slate-400">No activity yet</p>
                  </div>
                ) : (
                  [...task.activity].reverse().map(act => (
                    <div key={act.id} className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                        <Activity size={14} className="text-slate-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-sm font-medium text-slate-800">{act.userName}</span>
                          <span className="text-[10px] text-slate-400">{formatRelativeTime(act.timestamp)}</span>
                        </div>
                        <p className="text-sm text-slate-600">{act.details}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'attachments' && (
              <div className="space-y-3">
                {task.attachments.length === 0 ? (
                  <div className="text-center py-8">
                    <Paperclip size={32} className="text-slate-300 mx-auto mb-2" />
                    <p className="text-sm text-slate-400">No attachments</p>
                  </div>
                ) : (
                  task.attachments.map(att => (
                    <div key={att.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                      <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center">
                        <Paperclip size={18} className="text-slate-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-800 truncate">{att.name}</p>
                        <p className="text-xs text-slate-400">{att.size} · {att.type.toUpperCase()}</p>
                      </div>
                      <span className="text-[10px] text-slate-400">{formatRelativeTime(att.uploadedAt)}</span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

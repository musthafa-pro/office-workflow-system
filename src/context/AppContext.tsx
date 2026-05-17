import React, { createContext, useContext, useState, useCallback } from 'react';
import type {
  User, Task, Notification, FilterState
} from '../types';
import {
  users, tasks as initialTasks, notifications as initialNotifications
} from '../data/mockData';

interface AppContextType {
  currentUser: User;
  users: User[];
  tasks: Task[];
  notifications: Notification[];
  sidebarOpen: boolean;
  darkMode: boolean;
  filters: FilterState;
  selectedTaskId: string | null;
  
  setSidebarOpen: (open: boolean) => void;
  setDarkMode: (dark: boolean) => void;
  setFilters: (filters: FilterState | ((prev: FilterState) => FilterState)) => void;
  setSelectedTaskId: (id: string | null) => void;
  
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'activity' | 'comments' | 'attachments'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  addComment: (taskId: string, content: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  getUnreadCount: () => number;
  getFilteredTasks: () => Task[];
  getTaskById: (id: string) => Task | undefined;
}

const defaultFilters: FilterState = {
  search: '',
  status: 'all',
  priority: 'all',
  type: 'all',
  department: '',
  team: '',
  assignedTo: '',
  assignedBy: '',
  dateFrom: '',
  dateTo: '',
  overdue: false,
  tags: [],
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentUser] = useState<User>(users[0]);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  const addTask = useCallback((taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'activity' | 'comments' | 'attachments'>) => {
    const now = new Date().toISOString();
    const newTask: Task = {
      ...taskData,
      id: `task-${Date.now()}`,
      comments: [],
      activity: [{
        id: `act-${Date.now()}`,
        taskId: `task-${Date.now()}`,
        userId: currentUser.id,
        userName: currentUser.name,
        action: 'created',
        details: `Task created by ${currentUser.name}`,
        timestamp: now,
      }],
      attachments: [],
      createdAt: now,
      updatedAt: now,
    };
    setTasks(prev => [newTask, ...prev]);
  }, [currentUser]);

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(task => {
      if (task.id !== id) return task;
      const now = new Date().toISOString();
      const activityEntry = {
        id: `act-${Date.now()}-${Math.random()}`,
        taskId: id,
        userId: currentUser.id,
        userName: currentUser.name,
        action: 'updated',
        details: `Task updated by ${currentUser.name}`,
        timestamp: now,
      };
      return {
        ...task,
        ...updates,
        activity: [...task.activity, activityEntry],
        updatedAt: now,
      };
    }));
  }, [currentUser]);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const addComment = useCallback((taskId: string, content: string) => {
    setTasks(prev => prev.map(task => {
      if (task.id !== taskId) return task;
      const now = new Date().toISOString();
      return {
        ...task,
        comments: [...task.comments, {
          id: `c-${Date.now()}`,
          taskId,
          userId: currentUser.id,
          userName: currentUser.name,
          userAvatar: currentUser.avatar,
          content,
          createdAt: now,
        }],
        updatedAt: now,
      };
    }));
  }, [currentUser]);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  }, []);

  const getUnreadCount = useCallback(() => {
    return notifications.filter(n => !n.isRead).length;
  }, [notifications]);

  const getFilteredTasks = useCallback(() => {
    return tasks.filter(task => {
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          task.title.toLowerCase().includes(searchLower) ||
          task.description.toLowerCase().includes(searchLower) ||
          task.tags.some(t => t.toLowerCase().includes(searchLower));
        if (!matchesSearch) return false;
      }
      if (filters.status !== 'all' && task.status !== filters.status) return false;
      if (filters.priority !== 'all' && task.priority !== filters.priority) return false;
      if (filters.type !== 'all' && task.type !== filters.type) return false;
      if (filters.department && task.department !== filters.department) return false;
      if (filters.team && task.team !== filters.team) return false;
      if (filters.assignedTo && !task.assignedTo.includes(filters.assignedTo)) return false;
      if (filters.assignedBy && task.assignedBy !== filters.assignedBy) return false;
      if (filters.dateFrom && new Date(task.dueDate) < new Date(filters.dateFrom)) return false;
      if (filters.dateTo && new Date(task.dueDate) > new Date(filters.dateTo)) return false;
      if (filters.overdue) {
        if (task.status === 'completed' || task.status === 'cancelled') return false;
        if (new Date(task.dueDate) >= new Date()) return false;
      }
      if (filters.tags.length > 0 && !filters.tags.some(tag => task.tags.includes(tag))) return false;
      return true;
    });
  }, [tasks, filters]);

  const getTaskById = useCallback((id: string) => {
    return tasks.find(t => t.id === id);
  }, [tasks]);

  return (
    <AppContext.Provider value={{
      currentUser,
      users,
      tasks,
      notifications,
      sidebarOpen,
      darkMode,
      filters,
      selectedTaskId,
      setSidebarOpen,
      setDarkMode,
      setFilters,
      setSelectedTaskId,
      addTask,
      updateTask,
      deleteTask,
      addComment,
      markNotificationRead,
      markAllNotificationsRead,
      getUnreadCount,
      getFilteredTasks,
      getTaskById,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}

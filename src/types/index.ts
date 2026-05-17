// ============================================
// SCALABLE TASK MANAGEMENT SYSTEM - TYPES
// ============================================

export type UserRole = 'super_admin' | 'admin' | 'manager' | 'team_leader' | 'employee';

export type TaskPriority = 'low' | 'medium' | 'high' | 'emergency';

export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'delayed' | 'cancelled' | 'waiting';

export type TaskType = 'personal' | 'team' | 'recurring' | 'emergency';

export type RecurringPattern = 'daily' | 'weekly' | 'monthly' | 'custom';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  department: string;
  team: string;
  phone?: string;
  joinDate: string;
  isActive: boolean;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  headId: string;
  memberCount: number;
  color: string;
}

export interface Team {
  id: string;
  name: string;
  departmentId: string;
  memberIds: string[];
  leadId: string;
  color: string;
}

export interface TaskComment {
  id: string;
  taskId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  createdAt: string;
}

export interface TaskActivity {
  id: string;
  taskId: string;
  userId: string;
  userName: string;
  action: string;
  details: string;
  timestamp: string;
}

export interface TaskAttachment {
  id: string;
  taskId: string;
  name: string;
  url: string;
  type: string;
  size: string;
  uploadedBy: string;
  uploadedAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  department: string;
  team: string;
  priority: TaskPriority;
  status: TaskStatus;
  type: TaskType;
  assignedBy: string;
  assignedTo: string[];
  startDate: string;
  dueDate: string;
  reminderDate?: string;
  completedDate?: string;
  notes: string;
  tags: string[];
  colorLabel: string;
  isRecurring: boolean;
  recurringPattern?: RecurringPattern;
  progress: number;
  comments: TaskComment[];
  activity: TaskActivity[];
  attachments: TaskAttachment[];
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'task_assigned' | 'due_today' | 'overdue' | 'reminder' | 'task_updated' | 'task_completed' | 'comment_added';
  title: string;
  message: string;
  taskId?: string;
  isRead: boolean;
  createdAt: string;
}

export interface RolePermission {
  role: UserRole;
  permissions: {
    canCreateTask: boolean;
    canEditTask: boolean;
    canDeleteTask: boolean;
    canAssignTask: boolean;
    canViewAllTasks: boolean;
    canViewTeamTasks: boolean;
    canViewOwnTasks: boolean;
    canManageUsers: boolean;
    canManageDepartments: boolean;
    canViewAnalytics: boolean;
    canManageSettings: boolean;
    canExportData: boolean;
  };
}

export interface FilterState {
  search: string;
  status: TaskStatus | 'all';
  priority: TaskPriority | 'all';
  type: TaskType | 'all';
  department: string;
  team: string;
  assignedTo: string;
  assignedBy: string;
  dateFrom: string;
  dateTo: string;
  overdue: boolean;
  tags: string[];
}

export interface DashboardStats {
  totalTasks: number;
  pendingTasks: number;
  overdueTasks: number;
  completedTasks: number;
  emergencyTasks: number;
  tasksDueToday: number;
  completionRate: number;
  avgCompletionTime: number;
}

export interface DepartmentStats {
  department: string;
  total: number;
  completed: number;
  pending: number;
  overdue: number;
}

export interface PriorityStats {
  priority: TaskPriority;
  count: number;
  completed: number;
}

export interface WeeklyActivity {
  day: string;
  created: number;
  completed: number;
}

export interface TeamPerformance {
  team: string;
  memberCount: number;
  tasksAssigned: number;
  tasksCompleted: number;
  completionRate: number;
  avgTime: number;
}

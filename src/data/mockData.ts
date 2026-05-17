import type {
  User, Department, Team, Task, Notification,
  RolePermission, DashboardStats, DepartmentStats,
  PriorityStats, WeeklyActivity, TeamPerformance
} from '../types';

// ============================================
// USERS
// ============================================
export const users: User[] = [
  { id: 'u1', name: 'Sarah Mitchell', email: 'sarah.mitchell@company.com', avatar: 'https://i.pravatar.cc/150?u=sarah', role: 'super_admin', department: 'Executive', team: 'Leadership', phone: '+1-555-0101', joinDate: '2020-01-15', isActive: true },
  { id: 'u2', name: 'James Rodriguez', email: 'james.rodriguez@company.com', avatar: 'https://i.pravatar.cc/150?u=james', role: 'admin', department: 'Operations', team: 'Operations Core', phone: '+1-555-0102', joinDate: '2020-03-10', isActive: true },
  { id: 'u3', name: 'Emily Chen', email: 'emily.chen@company.com', avatar: 'https://i.pravatar.cc/150?u=emily', role: 'manager', department: 'Engineering', team: 'Backend Team', phone: '+1-555-0103', joinDate: '2020-06-20', isActive: true },
  { id: 'u4', name: 'Michael Park', email: 'michael.park@company.com', avatar: 'https://i.pravatar.cc/150?u=michael', role: 'manager', department: 'Marketing', team: 'Digital Marketing', phone: '+1-555-0104', joinDate: '2020-08-05', isActive: true },
  { id: 'u5', name: 'Lisa Thompson', email: 'lisa.thompson@company.com', avatar: 'https://i.pravatar.cc/150?u=lisa', role: 'team_leader', department: 'Engineering', team: 'Frontend Team', phone: '+1-555-0105', joinDate: '2021-01-12', isActive: true },
  { id: 'u6', name: 'David Kim', email: 'david.kim@company.com', avatar: 'https://i.pravatar.cc/150?u=david', role: 'team_leader', department: 'Sales', team: 'Enterprise Sales', phone: '+1-555-0106', joinDate: '2021-02-28', isActive: true },
  { id: 'u7', name: 'Anna Wilson', email: 'anna.wilson@company.com', avatar: 'https://i.pravatar.cc/150?u=anna', role: 'employee', department: 'Engineering', team: 'Backend Team', phone: '+1-555-0107', joinDate: '2021-06-15', isActive: true },
  { id: 'u8', name: 'Robert Brown', email: 'robert.brown@company.com', avatar: 'https://i.pravatar.cc/150?u=robert', role: 'employee', department: 'Engineering', team: 'Frontend Team', phone: '+1-555-0108', joinDate: '2021-09-01', isActive: true },
  { id: 'u9', name: 'Jessica Davis', email: 'jessica.davis@company.com', avatar: 'https://i.pravatar.cc/150?u=jessica', role: 'employee', department: 'Marketing', team: 'Content Team', phone: '+1-555-0109', joinDate: '2022-01-10', isActive: true },
  { id: 'u10', name: 'Chris Martin', email: 'chris.martin@company.com', avatar: 'https://i.pravatar.cc/150?u=chris', role: 'employee', department: 'Sales', team: 'SMB Sales', phone: '+1-555-0110', joinDate: '2022-03-22', isActive: true },
  { id: 'u11', name: 'Maria Garcia', email: 'maria.garcia@company.com', avatar: 'https://i.pravatar.cc/150?u=maria', role: 'employee', department: 'HR', team: 'Recruitment', phone: '+1-555-0111', joinDate: '2022-05-18', isActive: true },
  { id: 'u12', name: 'Kevin Lee', email: 'kevin.lee@company.com', avatar: 'https://i.pravatar.cc/150?u=kevin', role: 'employee', department: 'Engineering', team: 'QA Team', phone: '+1-555-0112', joinDate: '2022-07-30', isActive: true },
  { id: 'u13', name: 'Rachel Green', email: 'rachel.green@company.com', avatar: 'https://i.pravatar.cc/150?u=rachel', role: 'employee', department: 'Marketing', team: 'Design Team', phone: '+1-555-0113', joinDate: '2022-09-14', isActive: true },
  { id: 'u14', name: 'Tom Harris', email: 'tom.harris@company.com', avatar: 'https://i.pravatar.cc/150?u=tom', role: 'employee', department: 'Finance', team: 'Accounting', phone: '+1-555-0114', joinDate: '2023-01-05', isActive: true },
  { id: 'u15', name: 'Sophie Turner', email: 'sophie.turner@company.com', avatar: 'https://i.pravatar.cc/150?u=sophie', role: 'employee', department: 'Engineering', team: 'DevOps Team', phone: '+1-555-0115', joinDate: '2023-03-12', isActive: true },
];

// ============================================
// DEPARTMENTS
// ============================================
export const departments: Department[] = [
  { id: 'd1', name: 'Executive', description: 'Company leadership and strategic planning', headId: 'u1', memberCount: 1, color: '#6366f1' },
  { id: 'd2', name: 'Engineering', description: 'Software development and technical operations', headId: 'u3', memberCount: 6, color: '#3b82f6' },
  { id: 'd3', name: 'Marketing', description: 'Brand, content, and digital marketing', headId: 'u4', memberCount: 3, color: '#ec4899' },
  { id: 'd4', name: 'Sales', description: 'Revenue generation and client relations', headId: 'u6', memberCount: 2, color: '#f59e0b' },
  { id: 'd5', name: 'HR', description: 'Human resources and talent management', headId: 'u11', memberCount: 1, color: '#10b981' },
  { id: 'd6', name: 'Finance', description: 'Financial planning and accounting', headId: 'u14', memberCount: 1, color: '#8b5cf6' },
  { id: 'd7', name: 'Operations', description: 'Business operations and logistics', headId: 'u2', memberCount: 1, color: '#ef4444' },
];

// ============================================
// TEAMS
// ============================================
export const teams: Team[] = [
  { id: 't1', name: 'Leadership', departmentId: 'd1', memberIds: ['u1'], leadId: 'u1', color: '#6366f1' },
  { id: 't2', name: 'Backend Team', departmentId: 'd2', memberIds: ['u3', 'u7'], leadId: 'u3', color: '#3b82f6' },
  { id: 't3', name: 'Frontend Team', departmentId: 'd2', memberIds: ['u5', 'u8'], leadId: 'u5', color: '#06b6d4' },
  { id: 't4', name: 'QA Team', departmentId: 'd2', memberIds: ['u12'], leadId: 'u12', color: '#14b8a6' },
  { id: 't5', name: 'DevOps Team', departmentId: 'd2', memberIds: ['u15'], leadId: 'u15', color: '#0ea5e9' },
  { id: 't6', name: 'Digital Marketing', departmentId: 'd3', memberIds: ['u4'], leadId: 'u4', color: '#ec4899' },
  { id: 't7', name: 'Content Team', departmentId: 'd3', memberIds: ['u9'], leadId: 'u9', color: '#f472b6' },
  { id: 't8', name: 'Design Team', departmentId: 'd3', memberIds: ['u13'], leadId: 'u13', color: '#d946ef' },
  { id: 't9', name: 'Enterprise Sales', departmentId: 'd4', memberIds: ['u6'], leadId: 'u6', color: '#f59e0b' },
  { id: 't10', name: 'SMB Sales', departmentId: 'd4', memberIds: ['u10'], leadId: 'u10', color: '#f97316' },
  { id: 't11', name: 'Recruitment', departmentId: 'd5', memberIds: ['u11'], leadId: 'u11', color: '#10b981' },
  { id: 't12', name: 'Accounting', departmentId: 'd6', memberIds: ['u14'], leadId: 'u14', color: '#8b5cf6' },
  { id: 't13', name: 'Operations Core', departmentId: 'd7', memberIds: ['u2'], leadId: 'u2', color: '#ef4444' },
];

// ============================================
// TASKS
// ============================================
const today = new Date();
const formatDate = (daysOffset: number) => {
  const d = new Date(today);
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split('T')[0];
};

const formatDateTime = (daysOffset: number, hoursOffset: number = 0) => {
  const d = new Date(today);
  d.setDate(d.getDate() + daysOffset);
  d.setHours(d.getHours() + hoursOffset);
  return d.toISOString();
};

export const tasks: Task[] = [
  {
    id: 'task-001',
    title: 'Q4 Financial Report Preparation',
    description: 'Compile and analyze all financial data for Q4 2024. Include revenue breakdown, expense analysis, and profit margins. Prepare presentation slides for the board meeting.',
    category: 'Finance',
    department: 'Finance',
    team: 'Accounting',
    priority: 'high',
    status: 'in_progress',
    type: 'team',
    assignedBy: 'u1',
    assignedTo: ['u14'],
    startDate: formatDate(-5),
    dueDate: formatDate(3),
    reminderDate: formatDate(2),
    notes: 'Need to coordinate with all department heads for accurate data.',
    tags: ['finance', 'quarterly', 'board-meeting'],
    colorLabel: '#8b5cf6',
    isRecurring: false,
    progress: 65,
    comments: [
      { id: 'c1', taskId: 'task-001', userId: 'u1', userName: 'Sarah Mitchell', userAvatar: 'https://i.pravatar.cc/150?u=sarah', content: 'Please prioritize the revenue analysis section first.', createdAt: formatDateTime(-4, 2) },
      { id: 'c2', taskId: 'task-001', userId: 'u14', userName: 'Tom Harris', userAvatar: 'https://i.pravatar.cc/150?u=tom', content: 'Revenue analysis is 80% complete. Working on expense breakdown now.', createdAt: formatDateTime(-2, 5) },
    ],
    activity: [
      { id: 'a1', taskId: 'task-001', userId: 'u1', userName: 'Sarah Mitchell', action: 'created', details: 'Task created and assigned to Tom Harris', timestamp: formatDateTime(-5, 0) },
      { id: 'a2', taskId: 'task-001', userId: 'u14', userName: 'Tom Harris', action: 'updated', details: 'Changed status to In Progress', timestamp: formatDateTime(-4, 1) },
      { id: 'a3', taskId: 'task-001', userId: 'u14', userName: 'Tom Harris', action: 'progress', details: 'Updated progress to 65%', timestamp: formatDateTime(-2, 5) },
    ],
    attachments: [
      { id: 'att1', taskId: 'task-001', name: 'Q3_Financial_Report.pdf', url: '#', type: 'pdf', size: '2.4 MB', uploadedBy: 'u1', uploadedAt: formatDateTime(-5, 0) },
    ],
    createdAt: formatDateTime(-5, 0),
    updatedAt: formatDateTime(-2, 5),
  },
  {
    id: 'task-002',
    title: 'Server Migration to AWS',
    description: 'Migrate all production servers from on-premise data center to AWS cloud infrastructure. Ensure zero downtime during migration window.',
    category: 'Infrastructure',
    department: 'Engineering',
    team: 'DevOps Team',
    priority: 'emergency',
    status: 'in_progress',
    type: 'team',
    assignedBy: 'u3',
    assignedTo: ['u15', 'u3'],
    startDate: formatDate(-2),
    dueDate: formatDate(1),
    reminderDate: formatDate(0),
    notes: 'Critical migration - coordinate with all teams for maintenance window.',
    tags: ['infrastructure', 'aws', 'migration', 'critical'],
    colorLabel: '#ef4444',
    isRecurring: false,
    progress: 40,
    comments: [
      { id: 'c3', taskId: 'task-002', userId: 'u15', userName: 'Sophie Turner', userAvatar: 'https://i.pravatar.cc/150?u=sophie', content: 'Database backup completed successfully. Starting application server migration.', createdAt: formatDateTime(-1, 3) },
    ],
    activity: [
      { id: 'a4', taskId: 'task-002', userId: 'u3', userName: 'Emily Chen', action: 'created', details: 'Emergency task created for server migration', timestamp: formatDateTime(-2, 0) },
      { id: 'a5', taskId: 'task-002', userId: 'u15', userName: 'Sophie Turner', action: 'updated', details: 'Started migration process', timestamp: formatDateTime(-1, 3) },
    ],
    attachments: [],
    createdAt: formatDateTime(-2, 0),
    updatedAt: formatDateTime(-1, 3),
  },
  {
    id: 'task-003',
    title: 'Website Redesign - Homepage',
    description: 'Complete redesign of the company homepage with modern UI/UX. Include new hero section, feature highlights, and improved navigation.',
    category: 'Design',
    department: 'Marketing',
    team: 'Design Team',
    priority: 'high',
    status: 'pending',
    type: 'team',
    assignedBy: 'u4',
    assignedTo: ['u13', 'u8'],
    startDate: formatDate(0),
    dueDate: formatDate(7),
    reminderDate: formatDate(5),
    notes: 'Reference the brand guidelines v3.0 for color scheme and typography.',
    tags: ['design', 'website', 'redesign'],
    colorLabel: '#ec4899',
    isRecurring: false,
    progress: 0,
    comments: [],
    activity: [
      { id: 'a6', taskId: 'task-003', userId: 'u4', userName: 'Michael Park', action: 'created', details: 'Assigned to Rachel Green and Robert Brown', timestamp: formatDateTime(0, -2) },
    ],
    attachments: [
      { id: 'att2', taskId: 'task-003', name: 'Brand_Guidelines_v3.pdf', url: '#', type: 'pdf', size: '5.1 MB', uploadedBy: 'u4', uploadedAt: formatDateTime(0, -2) },
      { id: 'att3', taskId: 'task-003', name: 'Homepage_Mockup.fig', url: '#', type: 'figma', size: '12.3 MB', uploadedBy: 'u4', uploadedAt: formatDateTime(0, -1) },
    ],
    createdAt: formatDateTime(0, -2),
    updatedAt: formatDateTime(0, -2),
  },
  {
    id: 'task-004',
    title: 'Daily Standup Meeting Notes',
    description: 'Prepare and distribute daily standup meeting notes for the Engineering team. Include action items and blockers.',
    category: 'Meetings',
    department: 'Engineering',
    team: 'Backend Team',
    priority: 'medium',
    status: 'completed',
    type: 'recurring',
    assignedBy: 'u3',
    assignedTo: ['u7'],
    startDate: formatDate(-1),
    dueDate: formatDate(-1),
    completedDate: formatDate(-1),
    notes: 'Recurring daily task.',
    tags: ['meeting', 'daily', 'standup'],
    colorLabel: '#3b82f6',
    isRecurring: true,
    recurringPattern: 'daily',
    progress: 100,
    comments: [
      { id: 'c4', taskId: 'task-004', userId: 'u7', userName: 'Anna Wilson', userAvatar: 'https://i.pravatar.cc/150?u=anna', content: 'Standup notes completed and shared with the team.', createdAt: formatDateTime(-1, 4) },
    ],
    activity: [
      { id: 'a7', taskId: 'task-004', userId: 'u3', userName: 'Emily Chen', action: 'created', details: 'Recurring task assigned', timestamp: formatDateTime(-7, 0) },
      { id: 'a8', taskId: 'task-004', userId: 'u7', userName: 'Anna Wilson', action: 'completed', details: 'Task marked as completed', timestamp: formatDateTime(-1, 4) },
    ],
    attachments: [],
    createdAt: formatDateTime(-7, 0),
    updatedAt: formatDateTime(-1, 4),
  },
  {
    id: 'task-005',
    title: 'Client Proposal - TechCorp',
    description: 'Prepare a comprehensive proposal for TechCorp enterprise software solution. Include pricing, timeline, and implementation plan.',
    category: 'Sales',
    department: 'Sales',
    team: 'Enterprise Sales',
    priority: 'high',
    status: 'in_progress',
    type: 'team',
    assignedBy: 'u2',
    assignedTo: ['u6'],
    startDate: formatDate(-3),
    dueDate: formatDate(2),
    reminderDate: formatDate(1),
    notes: 'TechCorp is a high-value client. Ensure proposal is polished and competitive.',
    tags: ['sales', 'proposal', 'enterprise', 'techcorp'],
    colorLabel: '#f59e0b',
    isRecurring: false,
    progress: 75,
    comments: [
      { id: 'c5', taskId: 'task-005', userId: 'u6', userName: 'David Kim', userAvatar: 'https://i.pravatar.cc/150?u=david', content: 'Pricing section is done. Need review from finance team before finalizing.', createdAt: formatDateTime(-1, 6) },
      { id: 'c6', taskId: 'task-005', userId: 'u2', userName: 'James Rodriguez', userAvatar: 'https://i.pravatar.cc/150?u=james', content: 'Finance review approved. You can proceed with final version.', createdAt: formatDateTime(0, -3) },
    ],
    activity: [
      { id: 'a9', taskId: 'task-005', userId: 'u2', userName: 'James Rodriguez', action: 'created', details: 'High priority sales proposal assigned', timestamp: formatDateTime(-3, 0) },
      { id: 'a10', taskId: 'task-005', userId: 'u6', userName: 'David Kim', action: 'progress', details: 'Updated progress to 75%', timestamp: formatDateTime(-1, 6) },
    ],
    attachments: [
      { id: 'att4', taskId: 'task-005', name: 'TechCorp_Requirements.docx', url: '#', type: 'docx', size: '1.2 MB', uploadedBy: 'u6', uploadedAt: formatDateTime(-3, 1) },
    ],
    createdAt: formatDateTime(-3, 0),
    updatedAt: formatDateTime(0, -3),
  },
  {
    id: 'task-006',
    title: 'Employee Onboarding - New Hires Q1',
    description: 'Prepare onboarding materials and schedule orientation sessions for 5 new hires starting in Q1 2025.',
    category: 'HR',
    department: 'HR',
    team: 'Recruitment',
    priority: 'medium',
    status: 'pending',
    type: 'team',
    assignedBy: 'u2',
    assignedTo: ['u11'],
    startDate: formatDate(2),
    dueDate: formatDate(10),
    reminderDate: formatDate(8),
    notes: 'Coordinate with IT for laptop and access provisioning.',
    tags: ['hr', 'onboarding', 'new-hires'],
    colorLabel: '#10b981',
    isRecurring: false,
    progress: 10,
    comments: [],
    activity: [
      { id: 'a11', taskId: 'task-006', userId: 'u2', userName: 'James Rodriguez', action: 'created', details: 'Onboarding task created for Maria Garcia', timestamp: formatDateTime(-1, 0) },
    ],
    attachments: [],
    createdAt: formatDateTime(-1, 0),
    updatedAt: formatDateTime(-1, 0),
  },
  {
    id: 'task-007',
    title: 'API Performance Optimization',
    description: 'Optimize REST API endpoints to reduce response time by 40%. Focus on database query optimization and caching strategies.',
    category: 'Development',
    department: 'Engineering',
    team: 'Backend Team',
    priority: 'high',
    status: 'in_progress',
    type: 'team',
    assignedBy: 'u3',
    assignedTo: ['u7', 'u3'],
    startDate: formatDate(-7),
    dueDate: formatDate(0),
    reminderDate: formatDate(-1),
    notes: 'Current average response time is 450ms. Target is 270ms.',
    tags: ['development', 'api', 'performance', 'optimization'],
    colorLabel: '#3b82f6',
    isRecurring: false,
    progress: 85,
    comments: [
      { id: 'c7', taskId: 'task-007', userId: 'u7', userName: 'Anna Wilson', userAvatar: 'https://i.pravatar.cc/150?u=anna', content: 'Implemented Redis caching for user endpoints. Response time reduced to 180ms.', createdAt: formatDateTime(-2, 8) },
      { id: 'c8', taskId: 'task-007', userId: 'u3', userName: 'Emily Chen', userAvatar: 'https://i.pravatar.cc/150?u=emily', content: 'Excellent work! Please document the caching strategy for the team.', createdAt: formatDateTime(-1, 2) },
    ],
    activity: [
      { id: 'a12', taskId: 'task-007', userId: 'u3', userName: 'Emily Chen', action: 'created', details: 'Performance optimization task assigned', timestamp: formatDateTime(-7, 0) },
      { id: 'a13', taskId: 'task-007', userId: 'u7', userName: 'Anna Wilson', action: 'progress', details: 'Progress updated to 85%', timestamp: formatDateTime(-2, 8) },
    ],
    attachments: [],
    createdAt: formatDateTime(-7, 0),
    updatedAt: formatDateTime(-1, 2),
  },
  {
    id: 'task-008',
    title: 'Social Media Campaign - Product Launch',
    description: 'Design and execute social media campaign for the new product launch. Create content calendar, graphics, and ad copy.',
    category: 'Marketing',
    department: 'Marketing',
    team: 'Digital Marketing',
    priority: 'medium',
    status: 'pending',
    type: 'team',
    assignedBy: 'u4',
    assignedTo: ['u9', 'u13'],
    startDate: formatDate(1),
    dueDate: formatDate(14),
    reminderDate: formatDate(10),
    notes: 'Launch date is January 15th. Campaign should start 3 days before.',
    tags: ['marketing', 'social-media', 'campaign', 'product-launch'],
    colorLabel: '#ec4899',
    isRecurring: false,
    progress: 0,
    comments: [],
    activity: [
      { id: 'a14', taskId: 'task-008', userId: 'u4', userName: 'Michael Park', action: 'created', details: 'Campaign task assigned to Jessica and Rachel', timestamp: formatDateTime(-2, 0) },
    ],
    attachments: [],
    createdAt: formatDateTime(-2, 0),
    updatedAt: formatDateTime(-2, 0),
  },
  {
    id: 'task-009',
    title: 'Weekly Team Report',
    description: 'Compile weekly progress report for the Engineering department. Include sprint progress, blockers, and upcoming milestones.',
    category: 'Reporting',
    department: 'Engineering',
    team: 'Frontend Team',
    priority: 'medium',
    status: 'waiting',
    type: 'recurring',
    assignedBy: 'u5',
    assignedTo: ['u5'],
    startDate: formatDate(0),
    dueDate: formatDate(0),
    reminderDate: formatDate(0),
    notes: 'Weekly recurring task. Submit by EOD Friday.',
    tags: ['reporting', 'weekly', 'engineering'],
    colorLabel: '#06b6d4',
    isRecurring: true,
    recurringPattern: 'weekly',
    progress: 0,
    comments: [],
    activity: [
      { id: 'a15', taskId: 'task-009', userId: 'u5', userName: 'Lisa Thompson', action: 'created', details: 'Weekly report task created', timestamp: formatDateTime(-7, 0) },
    ],
    attachments: [],
    createdAt: formatDateTime(-7, 0),
    updatedAt: formatDateTime(-7, 0),
  },
  {
    id: 'task-010',
    title: 'Security Audit - Q4',
    description: 'Conduct comprehensive security audit of all systems and applications. Identify vulnerabilities and prepare remediation plan.',
    category: 'Security',
    department: 'Engineering',
    team: 'DevOps Team',
    priority: 'emergency',
    status: 'delayed',
    type: 'team',
    assignedBy: 'u1',
    assignedTo: ['u15', 'u3'],
    startDate: formatDate(-10),
    dueDate: formatDate(-2),
    notes: 'Critical security audit delayed due to server migration. Need to reschedule.',
    tags: ['security', 'audit', 'critical', 'q4'],
    colorLabel: '#ef4444',
    isRecurring: false,
    progress: 30,
    comments: [
      { id: 'c9', taskId: 'task-010', userId: 'u15', userName: 'Sophie Turner', userAvatar: 'https://i.pravatar.cc/150?u=sophie', content: 'Audit delayed due to AWS migration priority. Will resume once migration is complete.', createdAt: formatDateTime(-2, 10) },
      { id: 'c10', taskId: 'task-010', userId: 'u1', userName: 'Sarah Mitchell', userAvatar: 'https://i.pravatar.cc/150?u=sarah', content: 'Understood. Please provide a revised timeline by end of week.', createdAt: formatDateTime(-1, 9) },
    ],
    activity: [
      { id: 'a16', taskId: 'task-010', userId: 'u1', userName: 'Sarah Mitchell', action: 'created', details: 'Security audit task created', timestamp: formatDateTime(-10, 0) },
      { id: 'a17', taskId: 'task-010', userId: 'u15', userName: 'Sophie Turner', action: 'updated', details: 'Status changed to Delayed', timestamp: formatDateTime(-2, 10) },
    ],
    attachments: [
      { id: 'att5', taskId: 'task-010', name: 'Security_Checklist.xlsx', url: '#', type: 'xlsx', size: '856 KB', uploadedBy: 'u1', uploadedAt: formatDateTime(-10, 0) },
    ],
    createdAt: formatDateTime(-10, 0),
    updatedAt: formatDateTime(-1, 9),
  },
  {
    id: 'task-011',
    title: 'Update Employee Handbook',
    description: 'Review and update the employee handbook with new policies, benefits information, and remote work guidelines.',
    category: 'HR',
    department: 'HR',
    team: 'Recruitment',
    priority: 'low',
    status: 'pending',
    type: 'personal',
    assignedBy: 'u11',
    assignedTo: ['u11'],
    startDate: formatDate(5),
    dueDate: formatDate(20),
    reminderDate: formatDate(15),
    notes: 'Include new remote work policy approved in December.',
    tags: ['hr', 'handbook', 'policy'],
    colorLabel: '#10b981',
    isRecurring: false,
    progress: 0,
    comments: [],
    activity: [
      { id: 'a18', taskId: 'task-011', userId: 'u11', userName: 'Maria Garcia', action: 'created', details: 'Personal task created', timestamp: formatDateTime(-3, 0) },
    ],
    attachments: [],
    createdAt: formatDateTime(-3, 0),
    updatedAt: formatDateTime(-3, 0),
  },
  {
    id: 'task-012',
    title: 'Fix Critical Bug - Payment Gateway',
    description: 'Urgent fix needed for payment gateway integration. Some transactions are failing with timeout errors.',
    category: 'Bug Fix',
    department: 'Engineering',
    team: 'Backend Team',
    priority: 'emergency',
    status: 'in_progress',
    type: 'emergency',
    assignedBy: 'u3',
    assignedTo: ['u7'],
    startDate: formatDate(0),
    dueDate: formatDate(0),
    reminderDate: formatDate(0),
    notes: 'Affecting ~5% of transactions. Customer complaints increasing.',
    tags: ['bug', 'payment', 'critical', 'hotfix'],
    colorLabel: '#ef4444',
    isRecurring: false,
    progress: 60,
    comments: [
      { id: 'c11', taskId: 'task-012', userId: 'u7', userName: 'Anna Wilson', userAvatar: 'https://i.pravatar.cc/150?u=anna', content: 'Identified the issue - timeout threshold too low for high-latency regions. Increasing from 5s to 15s.', createdAt: formatDateTime(0, -4) },
    ],
    activity: [
      { id: 'a19', taskId: 'task-012', userId: 'u3', userName: 'Emily Chen', action: 'created', details: 'Emergency bug fix task created', timestamp: formatDateTime(0, -6) },
      { id: 'a20', taskId: 'task-012', userId: 'u7', userName: 'Anna Wilson', action: 'updated', details: 'Started working on the fix', timestamp: formatDateTime(0, -4) },
    ],
    attachments: [],
    createdAt: formatDateTime(0, -6),
    updatedAt: formatDateTime(0, -4),
  },
  {
    id: 'task-013',
    title: 'Monthly Newsletter',
    description: 'Prepare and send monthly company newsletter. Include updates, achievements, and upcoming events.',
    category: 'Content',
    department: 'Marketing',
    team: 'Content Team',
    priority: 'medium',
    status: 'pending',
    type: 'recurring',
    assignedBy: 'u4',
    assignedTo: ['u9'],
    startDate: formatDate(5),
    dueDate: formatDate(10),
    reminderDate: formatDate(8),
    notes: 'Monthly recurring task.',
    tags: ['content', 'newsletter', 'monthly'],
    colorLabel: '#f472b6',
    isRecurring: true,
    recurringPattern: 'monthly',
    progress: 0,
    comments: [],
    activity: [
      { id: 'a21', taskId: 'task-013', userId: 'u4', userName: 'Michael Park', action: 'created', details: 'Monthly newsletter task assigned', timestamp: formatDateTime(-5, 0) },
    ],
    attachments: [],
    createdAt: formatDateTime(-5, 0),
    updatedAt: formatDateTime(-5, 0),
  },
  {
    id: 'task-014',
    title: 'Vendor Contract Renewal',
    description: 'Review and negotiate renewal terms with key software vendors. Prepare comparison analysis for alternatives.',
    category: 'Procurement',
    department: 'Operations',
    team: 'Operations Core',
    priority: 'high',
    status: 'in_progress',
    type: 'team',
    assignedBy: 'u2',
    assignedTo: ['u2'],
    startDate: formatDate(-5),
    dueDate: formatDate(5),
    reminderDate: formatDate(3),
    notes: 'Contracts expire end of January. Need decisions by mid-January.',
    tags: ['procurement', 'contracts', 'vendors'],
    colorLabel: '#ef4444',
    isRecurring: false,
    progress: 50,
    comments: [
      { id: 'c12', taskId: 'task-014', userId: 'u2', userName: 'James Rodriguez', userAvatar: 'https://i.pravatar.cc/150?u=james', content: 'Received quotes from 3 alternative vendors. Preparing comparison matrix.', createdAt: formatDateTime(-2, 3) },
    ],
    activity: [
      { id: 'a22', taskId: 'task-014', userId: 'u2', userName: 'James Rodriguez', action: 'created', details: 'Contract renewal task created', timestamp: formatDateTime(-5, 0) },
      { id: 'a23', taskId: 'task-014', userId: 'u2', userName: 'James Rodriguez', action: 'progress', details: 'Progress updated to 50%', timestamp: formatDateTime(-2, 3) },
    ],
    attachments: [
      { id: 'att6', taskId: 'task-014', name: 'Vendor_Quotes_2024.xlsx', url: '#', type: 'xlsx', size: '234 KB', uploadedBy: 'u2', uploadedAt: formatDateTime(-2, 3) },
    ],
    createdAt: formatDateTime(-5, 0),
    updatedAt: formatDateTime(-2, 3),
  },
  {
    id: 'task-015',
    title: 'Unit Test Coverage - Frontend',
    description: 'Increase unit test coverage for frontend components from 45% to 80%. Focus on critical user flows.',
    category: 'QA',
    department: 'Engineering',
    team: 'Frontend Team',
    priority: 'medium',
    status: 'pending',
    type: 'team',
    assignedBy: 'u5',
    assignedTo: ['u8', 'u12'],
    startDate: formatDate(1),
    dueDate: formatDate(14),
    reminderDate: formatDate(10),
    notes: 'Use Jest and React Testing Library. Focus on form validation and API integration tests.',
    tags: ['qa', 'testing', 'frontend', 'coverage'],
    colorLabel: '#14b8a6',
    isRecurring: false,
    progress: 0,
    comments: [],
    activity: [
      { id: 'a24', taskId: 'task-015', userId: 'u5', userName: 'Lisa Thompson', action: 'created', details: 'Testing task assigned to Robert and Kevin', timestamp: formatDateTime(-1, 0) },
    ],
    attachments: [],
    createdAt: formatDateTime(-1, 0),
    updatedAt: formatDateTime(-1, 0),
  },
  {
    id: 'task-016',
    title: 'Customer Feedback Analysis',
    description: 'Analyze Q4 customer feedback data. Identify trends, common issues, and improvement opportunities.',
    category: 'Analysis',
    department: 'Marketing',
    team: 'Digital Marketing',
    priority: 'medium',
    status: 'completed',
    type: 'team',
    assignedBy: 'u4',
    assignedTo: ['u9'],
    startDate: formatDate(-8),
    dueDate: formatDate(-2),
    completedDate: formatDate(-2),
    notes: 'Use the new feedback analytics tool for sentiment analysis.',
    tags: ['analysis', 'feedback', 'customer', 'q4'],
    colorLabel: '#ec4899',
    isRecurring: false,
    progress: 100,
    comments: [
      { id: 'c13', taskId: 'task-016', userId: 'u9', userName: 'Jessica Davis', userAvatar: 'https://i.pravatar.cc/150?u=jessica', content: 'Analysis complete. Key finding: 78% positive sentiment, main issue is response time.', createdAt: formatDateTime(-2, 5) },
    ],
    activity: [
      { id: 'a25', taskId: 'task-016', userId: 'u4', userName: 'Michael Park', action: 'created', details: 'Feedback analysis task assigned', timestamp: formatDateTime(-8, 0) },
      { id: 'a26', taskId: 'task-016', userId: 'u9', userName: 'Jessica Davis', action: 'completed', details: 'Task completed with findings report', timestamp: formatDateTime(-2, 5) },
    ],
    attachments: [
      { id: 'att7', taskId: 'task-016', name: 'Q4_Customer_Feedback_Report.pdf', url: '#', type: 'pdf', size: '3.2 MB', uploadedBy: 'u9', uploadedAt: formatDateTime(-2, 5) },
    ],
    createdAt: formatDateTime(-8, 0),
    updatedAt: formatDateTime(-2, 5),
  },
  {
    id: 'task-017',
    title: 'Database Backup Verification',
    description: 'Verify integrity of all database backups. Test restore procedures and document recovery time objectives.',
    category: 'Infrastructure',
    department: 'Engineering',
    team: 'DevOps Team',
    priority: 'high',
    status: 'pending',
    type: 'recurring',
    assignedBy: 'u15',
    assignedTo: ['u15'],
    startDate: formatDate(2),
    dueDate: formatDate(4),
    reminderDate: formatDate(3),
    notes: 'Monthly backup verification. Critical for disaster recovery compliance.',
    tags: ['infrastructure', 'backup', 'disaster-recovery'],
    colorLabel: '#0ea5e9',
    isRecurring: true,
    recurringPattern: 'monthly',
    progress: 0,
    comments: [],
    activity: [
      { id: 'a27', taskId: 'task-017', userId: 'u15', userName: 'Sophie Turner', action: 'created', details: 'Monthly backup verification task', timestamp: formatDateTime(-2, 0) },
    ],
    attachments: [],
    createdAt: formatDateTime(-2, 0),
    updatedAt: formatDateTime(-2, 0),
  },
  {
    id: 'task-018',
    title: 'Lead Generation - Q1 Campaign',
    description: 'Execute lead generation campaign for Q1 2025. Target 500 qualified leads through LinkedIn and email outreach.',
    category: 'Sales',
    department: 'Sales',
    team: 'SMB Sales',
    priority: 'high',
    status: 'in_progress',
    type: 'team',
    assignedBy: 'u6',
    assignedTo: ['u10'],
    startDate: formatDate(-1),
    dueDate: formatDate(30),
    reminderDate: formatDate(15),
    notes: 'Focus on mid-market companies in tech and finance sectors.',
    tags: ['sales', 'leads', 'campaign', 'q1'],
    colorLabel: '#f97316',
    isRecurring: false,
    progress: 20,
    comments: [
      { id: 'c14', taskId: 'task-018', userId: 'u10', userName: 'Chris Martin', userAvatar: 'https://i.pravatar.cc/150?u=chris', content: 'Set up LinkedIn Sales Navigator. Starting outreach tomorrow.', createdAt: formatDateTime(0, -2) },
    ],
    activity: [
      { id: 'a28', taskId: 'task-018', userId: 'u6', userName: 'David Kim', action: 'created', details: 'Lead generation task assigned to Chris', timestamp: formatDateTime(-1, 0) },
      { id: 'a29', taskId: 'task-018', userId: 'u10', userName: 'Chris Martin', action: 'updated', details: 'Started campaign setup', timestamp: formatDateTime(0, -2) },
    ],
    attachments: [],
    createdAt: formatDateTime(-1, 0),
    updatedAt: formatDateTime(0, -2),
  },
  {
    id: 'task-019',
    title: 'Accessibility Audit - Web App',
    description: 'Conduct WCAG 2.1 AA compliance audit for the main web application. Document violations and create remediation plan.',
    category: 'QA',
    department: 'Engineering',
    team: 'Frontend Team',
    priority: 'medium',
    status: 'pending',
    type: 'team',
    assignedBy: 'u5',
    assignedTo: ['u8'],
    startDate: formatDate(3),
    dueDate: formatDate(17),
    reminderDate: formatDate(14),
    notes: 'Use automated tools (Axe, Lighthouse) plus manual testing with screen readers.',
    tags: ['qa', 'accessibility', 'wcag', 'audit'],
    colorLabel: '#06b6d4',
    isRecurring: false,
    progress: 0,
    comments: [],
    activity: [
      { id: 'a30', taskId: 'task-019', userId: 'u5', userName: 'Lisa Thompson', action: 'created', details: 'Accessibility audit assigned to Robert', timestamp: formatDateTime(-1, 0) },
    ],
    attachments: [],
    createdAt: formatDateTime(-1, 0),
    updatedAt: formatDateTime(-1, 0),
  },
  {
    id: 'task-020',
    title: 'Budget Planning - 2025',
    description: 'Prepare departmental budget proposals for fiscal year 2025. Include headcount, tools, training, and project budgets.',
    category: 'Finance',
    department: 'Finance',
    team: 'Accounting',
    priority: 'high',
    status: 'in_progress',
    type: 'team',
    assignedBy: 'u1',
    assignedTo: ['u14', 'u2'],
    startDate: formatDate(-3),
    dueDate: formatDate(7),
    reminderDate: formatDate(5),
    notes: 'All departments must submit proposals by January 10th.',
    tags: ['finance', 'budget', '2025', 'planning'],
    colorLabel: '#8b5cf6',
    isRecurring: false,
    progress: 45,
    comments: [
      { id: 'c15', taskId: 'task-020', userId: 'u14', userName: 'Tom Harris', userAvatar: 'https://i.pravatar.cc/150?u=tom', content: 'Engineering and Marketing budgets received. Waiting for Sales and HR.', createdAt: formatDateTime(-1, 4) },
    ],
    activity: [
      { id: 'a31', taskId: 'task-020', userId: 'u1', userName: 'Sarah Mitchell', action: 'created', details: 'Budget planning task created', timestamp: formatDateTime(-3, 0) },
      { id: 'a32', taskId: 'task-020', userId: 'u14', userName: 'Tom Harris', action: 'progress', details: 'Progress updated to 45%', timestamp: formatDateTime(-1, 4) },
    ],
    attachments: [
      { id: 'att8', taskId: 'task-020', name: 'Budget_Template_2025.xlsx', url: '#', type: 'xlsx', size: '156 KB', uploadedBy: 'u1', uploadedAt: formatDateTime(-3, 0) },
    ],
    createdAt: formatDateTime(-3, 0),
    updatedAt: formatDateTime(-1, 4),
  },
];

// ============================================
// NOTIFICATIONS
// ============================================
export const notifications: Notification[] = [
  { id: 'n1', userId: 'u1', type: 'task_assigned', title: 'New Task Assigned', message: 'Budget Planning - 2025 has been assigned to Tom Harris', taskId: 'task-020', isRead: false, createdAt: formatDateTime(-3, 0) },
  { id: 'n2', userId: 'u14', type: 'task_assigned', title: 'New Task Assigned', message: 'Q4 Financial Report Preparation assigned to you', taskId: 'task-001', isRead: true, createdAt: formatDateTime(-5, 0) },
  { id: 'n3', userId: 'u7', type: 'due_today', title: 'Task Due Today', message: 'API Performance Optimization is due today', taskId: 'task-007', isRead: false, createdAt: formatDateTime(0, -6) },
  { id: 'n4', userId: 'u15', type: 'overdue', title: 'Task Overdue', message: 'Security Audit - Q4 is 2 days overdue', taskId: 'task-010', isRead: false, createdAt: formatDateTime(-2, 0) },
  { id: 'n5', userId: 'u6', type: 'task_updated', title: 'Task Updated', message: 'Client Proposal - TechCorp progress updated to 75%', taskId: 'task-005', isRead: true, createdAt: formatDateTime(-1, 6) },
  { id: 'n6', userId: 'u3', type: 'comment_added', title: 'New Comment', message: 'Anna Wilson commented on API Performance Optimization', taskId: 'task-007', isRead: false, createdAt: formatDateTime(-2, 8) },
  { id: 'n7', userId: 'u4', type: 'task_completed', title: 'Task Completed', message: 'Customer Feedback Analysis has been completed', taskId: 'task-016', isRead: true, createdAt: formatDateTime(-2, 5) },
  { id: 'n8', userId: 'u5', type: 'reminder', title: 'Task Reminder', message: 'Weekly Team Report is due today', taskId: 'task-009', isRead: false, createdAt: formatDateTime(0, -3) },
  { id: 'n9', userId: 'u7', type: 'task_assigned', title: 'New Task Assigned', message: 'Fix Critical Bug - Payment Gateway assigned to you', taskId: 'task-012', isRead: false, createdAt: formatDateTime(0, -6) },
  { id: 'n10', userId: 'u2', type: 'task_updated', title: 'Task Updated', message: 'Vendor Contract Renewal progress updated to 50%', taskId: 'task-014', isRead: true, createdAt: formatDateTime(-2, 3) },
];

// ============================================
// ROLE PERMISSIONS
// ============================================
export const rolePermissions: RolePermission[] = [
  {
    role: 'super_admin',
    permissions: {
      canCreateTask: true, canEditTask: true, canDeleteTask: true,
      canAssignTask: true, canViewAllTasks: true, canViewTeamTasks: true,
      canViewOwnTasks: true, canManageUsers: true, canManageDepartments: true,
      canViewAnalytics: true, canManageSettings: true, canExportData: true,
    },
  },
  {
    role: 'admin',
    permissions: {
      canCreateTask: true, canEditTask: true, canDeleteTask: true,
      canAssignTask: true, canViewAllTasks: true, canViewTeamTasks: true,
      canViewOwnTasks: true, canManageUsers: true, canManageDepartments: true,
      canViewAnalytics: true, canManageSettings: true, canExportData: true,
    },
  },
  {
    role: 'manager',
    permissions: {
      canCreateTask: true, canEditTask: true, canDeleteTask: false,
      canAssignTask: true, canViewAllTasks: false, canViewTeamTasks: true,
      canViewOwnTasks: true, canManageUsers: false, canManageDepartments: false,
      canViewAnalytics: true, canManageSettings: false, canExportData: true,
    },
  },
  {
    role: 'team_leader',
    permissions: {
      canCreateTask: true, canEditTask: true, canDeleteTask: false,
      canAssignTask: true, canViewAllTasks: false, canViewTeamTasks: true,
      canViewOwnTasks: true, canManageUsers: false, canManageDepartments: false,
      canViewAnalytics: false, canManageSettings: false, canExportData: false,
    },
  },
  {
    role: 'employee',
    permissions: {
      canCreateTask: true, canEditTask: true, canDeleteTask: false,
      canAssignTask: false, canViewAllTasks: false, canViewTeamTasks: false,
      canViewOwnTasks: true, canManageUsers: false, canManageDepartments: false,
      canViewAnalytics: false, canManageSettings: false, canExportData: false,
    },
  },
];

// ============================================
// DASHBOARD STATS (computed)
// ============================================
export const getDashboardStats = (): DashboardStats => {
  const total = tasks.length;
  const pending = tasks.filter(t => t.status === 'pending').length;
  const overdue = tasks.filter(t => {
    if (t.status === 'completed' || t.status === 'cancelled') return false;
    return new Date(t.dueDate) < new Date();
  }).length;
  const completed = tasks.filter(t => t.status === 'completed').length;
  const emergency = tasks.filter(t => t.priority === 'emergency').length;
  const dueToday = tasks.filter(t => {
    if (t.status === 'completed' || t.status === 'cancelled') return false;
    return t.dueDate === formatDate(0);
  }).length;
  const completionRate = Math.round((completed / total) * 100);
  
  return {
    totalTasks: total,
    pendingTasks: pending,
    overdueTasks: overdue,
    completedTasks: completed,
    emergencyTasks: emergency,
    tasksDueToday: dueToday,
    completionRate,
    avgCompletionTime: 4.2,
  };
};

export const getDepartmentStats = (): DepartmentStats[] => {
  const deptNames = [...new Set(tasks.map(t => t.department))];
  return deptNames.map(dept => {
    const deptTasks = tasks.filter(t => t.department === dept);
    return {
      department: dept,
      total: deptTasks.length,
      completed: deptTasks.filter(t => t.status === 'completed').length,
      pending: deptTasks.filter(t => t.status === 'pending').length,
      overdue: deptTasks.filter(t => {
        if (t.status === 'completed' || t.status === 'cancelled') return false;
        return new Date(t.dueDate) < new Date();
      }).length,
    };
  });
};

export const getPriorityStats = (): PriorityStats[] => {
  const priorities = ['low', 'medium', 'high', 'emergency'] as const;
  return priorities.map(p => {
    const pTasks = tasks.filter(t => t.priority === p);
    return {
      priority: p,
      count: pTasks.length,
      completed: pTasks.filter(t => t.status === 'completed').length,
    };
  });
};

export const getWeeklyActivity = (): WeeklyActivity[] => [
  { day: 'Mon', created: 5, completed: 3 },
  { day: 'Tue', created: 3, completed: 4 },
  { day: 'Wed', created: 7, completed: 2 },
  { day: 'Thu', created: 4, completed: 5 },
  { day: 'Fri', created: 6, completed: 4 },
  { day: 'Sat', created: 1, completed: 2 },
  { day: 'Sun', created: 0, completed: 1 },
];

export const getTeamPerformance = (): TeamPerformance[] => {
  const teamNames = [...new Set(tasks.map(t => t.team))];
  return teamNames.map(team => {
    const teamTasks = tasks.filter(t => t.team === team);
    const completed = teamTasks.filter(t => t.status === 'completed').length;
    return {
      team,
      memberCount: teams.find(t => t.name === team)?.memberIds.length || 1,
      tasksAssigned: teamTasks.length,
      tasksCompleted: completed,
      completionRate: teamTasks.length > 0 ? Math.round((completed / teamTasks.length) * 100) : 0,
      avgTime: Math.round(Math.random() * 5 + 2),
    };
  }).sort((a, b) => b.completionRate - a.completionRate);
};

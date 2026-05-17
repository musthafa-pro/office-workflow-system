import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, ListTodo, Users, BarChart3, Bell,
  Settings, ChevronLeft, ChevronRight, Shield, FileText,
  Calendar, Clock, AlertTriangle, CheckCircle2, HelpCircle,
  ChevronDown, Briefcase
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  badge?: number;
  children?: { label: string; path: string; icon: React.ReactNode }[];
}

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
  {
    label: 'Tasks',
    path: '/tasks',
    icon: <ListTodo size={20} />,
    children: [
      { label: 'All Tasks', path: '/tasks', icon: <FileText size={16} /> },
      { label: 'My Tasks', path: '/tasks?filter=my', icon: <CheckCircle2 size={16} /> },
      { label: 'Overdue', path: '/tasks?filter=overdue', icon: <AlertTriangle size={16} /> },
      { label: 'Due Today', path: '/tasks?filter=today', icon: <Clock size={16} /> },
      { label: 'Upcoming', path: '/tasks?filter=upcoming', icon: <Calendar size={16} /> },
    ],
  },
  { label: 'Team', path: '/users', icon: <Users size={20} /> },
  { label: 'Analytics', path: '/analytics', icon: <BarChart3 size={20} /> },
  { label: 'Notifications', path: '/notifications', icon: <Bell size={20} />, badge: 0 },
];

const bottomNavItems: NavItem[] = [
  { label: 'Settings', path: '/settings', icon: <Settings size={20} /> },
  { label: 'Help', path: '/help', icon: <HelpCircle size={20} /> },
];

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen, getUnreadCount } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [expandedItem, setExpandedItem] = useState<string | null>('Tasks');
  const unreadCount = getUnreadCount();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path.split('?')[0]);
  };

  const toggleExpand = (label: string) => {
    setExpandedItem(expandedItem === label ? null : label);
  };

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <motion.aside
        className={`fixed left-0 top-0 h-full bg-white border-r border-slate-200 z-50 flex flex-col transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-0 lg:w-16'
        } overflow-hidden`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-3 min-w-[200px]">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shrink-0">
              <Briefcase size={18} className="text-white" />
            </div>
            {sidebarOpen && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="overflow-hidden"
              >
                <h1 className="font-bold text-slate-800 text-sm whitespace-nowrap">TaskFlow Pro</h1>
                <p className="text-[10px] text-slate-400 whitespace-nowrap">Enterprise Workspace</p>
              </motion.div>
            )}
          </div>
        </div>

        {/* Toggle button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute -right-3 top-20 w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow z-10 hidden lg:flex"
        >
          {sidebarOpen ? <ChevronLeft size={14} className="text-slate-500" /> : <ChevronRight size={14} className="text-slate-500" />}
        </button>

        {/* Main Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item) => (
            <div key={item.label}>
              <button
                onClick={() => {
                  if (item.children) {
                    toggleExpand(item.label);
                  } else {
                    navigate(item.path);
                    if (window.innerWidth < 1024) setSidebarOpen(false);
                  }
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive(item.path)
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className={`shrink-0 ${isActive(item.path) ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'}`}>
                  {item.icon}
                </span>
                {sidebarOpen && (
                  <>
                    <span className="flex-1 text-left whitespace-nowrap">{item.label}</span>
                    {item.badge !== undefined && unreadCount > 0 && (
                      <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                        {unreadCount}
                      </span>
                    )}
                    {item.children && (
                      <ChevronDown
                        size={14}
                        className={`text-slate-400 transition-transform ${expandedItem === item.label ? 'rotate-180' : ''}`}
                      />
                    )}
                  </>
                )}
              </button>

              {/* Submenu */}
              {item.children && sidebarOpen && (
                <AnimatePresence>
                  {expandedItem === item.label && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="ml-4 pl-4 border-l border-slate-200 mt-1 space-y-0.5">
                        {item.children.map((child) => (
                          <button
                            key={child.label}
                            onClick={() => {
                              navigate(child.path);
                              if (window.innerWidth < 1024) setSidebarOpen(false);
                            }}
                            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                              isActive(child.path)
                                ? 'bg-indigo-50/50 text-indigo-600'
                                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <span className="text-slate-400">{child.icon}</span>
                            <span className="whitespace-nowrap">{child.label}</span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </nav>

        {/* Bottom Nav */}
        <div className="px-3 py-3 border-t border-slate-100 space-y-1">
          {bottomNavItems.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                navigate(item.path);
                if (window.innerWidth < 1024) setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive(item.path)
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className={`shrink-0 ${isActive(item.path) ? 'text-indigo-600' : 'text-slate-400'}`}>
                {item.icon}
              </span>
              {sidebarOpen && <span className="whitespace-nowrap">{item.label}</span>}
            </button>
          ))}
        </div>

        {/* User Profile */}
        <div className="px-3 py-3 border-t border-slate-100">
          <div className={`flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-50 ${!sidebarOpen && 'justify-center'}`}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
              SM
            </div>
            {sidebarOpen && (
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-slate-800 truncate">Sarah Mitchell</p>
                <div className="flex items-center gap-1.5">
                  <Shield size={10} className="text-violet-500" />
                  <span className="text-[10px] text-slate-400">Super Admin</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.aside>
    </>
  );
}

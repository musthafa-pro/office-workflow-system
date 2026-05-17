import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings, Bell, Shield, User, Palette, Globe,
  Mail, Smartphone, Moon, Sun, Check, ChevronRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function SettingsPage() {
  const { darkMode, setDarkMode } = useApp();
  const [activeSection, setActiveSection] = useState('general');
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);
  const [taskReminders, setTaskReminders] = useState(true);
  const [dailyDigest, setDailyDigest] = useState(false);
  const [twoFactor, setTwoFactor] = useState(false);
  const [language, setLanguage] = useState('en');

  const sections = [
    { id: 'general', label: 'General', icon: <Settings size={18} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
    { id: 'security', label: 'Security', icon: <Shield size={18} /> },
    { id: 'appearance', label: 'Appearance', icon: <Palette size={18} /> },
  ];

  return (
    <div className="space-y-5 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500 mt-1">Manage your workspace preferences and account settings</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-56 shrink-0">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${
                  activeSection === section.id
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className={activeSection === section.id ? 'text-indigo-600' : 'text-slate-400'}>
                  {section.icon}
                </span>
                {section.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeSection === 'general' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-slate-100">
                <h3 className="font-semibold text-slate-800">General Settings</h3>
                <p className="text-xs text-slate-400 mt-0.5">Manage your basic workspace preferences</p>
              </div>
              <div className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Globe size={18} className="text-slate-400" />
                    <div>
                      <p className="text-sm font-medium text-slate-700">Language</p>
                      <p className="text-xs text-slate-400">Select your preferred language</p>
                    </div>
                  </div>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  >
                    <option value="en">English</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                    <option value="de">German</option>
                  </select>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <User size={18} className="text-slate-400" />
                    <div>
                      <p className="text-sm font-medium text-slate-700">Profile Visibility</p>
                      <p className="text-xs text-slate-400">Make your profile visible to team members</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600" />
                  </label>
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'notifications' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-slate-100">
                <h3 className="font-semibold text-slate-800">Notification Preferences</h3>
                <p className="text-xs text-slate-400 mt-0.5">Control how and when you receive notifications</p>
              </div>
              <div className="p-6 space-y-6">
                {[
                  { id: 'email', label: 'Email Notifications', desc: 'Receive notifications via email', icon: <Mail size={18} />, state: emailNotif, setState: setEmailNotif },
                  { id: 'push', label: 'Push Notifications', desc: 'Receive push notifications in browser', icon: <Smartphone size={18} />, state: pushNotif, setState: setPushNotif },
                  { id: 'reminders', label: 'Task Reminders', desc: 'Get reminded before task deadlines', icon: <Bell size={18} />, state: taskReminders, setState: setTaskReminders },
                  { id: 'digest', label: 'Daily Digest', desc: 'Receive a daily summary of your tasks', icon: <Check size={18} />, state: dailyDigest, setState: setDailyDigest },
                ].map(item => (
                  <div key={item.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-slate-400">{item.icon}</span>
                      <div>
                        <p className="text-sm font-medium text-slate-700">{item.label}</p>
                        <p className="text-xs text-slate-400">{item.desc}</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={item.state}
                        onChange={(e) => item.setState(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600" />
                    </label>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeSection === 'security' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-slate-100">
                <h3 className="font-semibold text-slate-800">Security Settings</h3>
                <p className="text-xs text-slate-400 mt-0.5">Protect your account with advanced security</p>
              </div>
              <div className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Shield size={18} className="text-slate-400" />
                    <div>
                      <p className="text-sm font-medium text-slate-700">Two-Factor Authentication</p>
                      <p className="text-xs text-slate-400">Add an extra layer of security</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={twoFactor}
                      onChange={(e) => setTwoFactor(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600" />
                  </label>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Mail size={18} className="text-slate-400" />
                    <div>
                      <p className="text-sm font-medium text-slate-700">Change Password</p>
                      <p className="text-xs text-slate-400">Update your password regularly</p>
                    </div>
                  </div>
                  <button className="text-xs text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1">
                    Update <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'appearance' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-slate-100">
                <h3 className="font-semibold text-slate-800">Appearance</h3>
                <p className="text-xs text-slate-400 mt-0.5">Customize how TaskFlow looks</p>
              </div>
              <div className="p-6 space-y-6">
                <div>
                  <p className="text-sm font-medium text-slate-700 mb-3">Theme</p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setDarkMode(false)}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                        !darkMode ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <Sun size={20} className={!darkMode ? 'text-indigo-600' : 'text-slate-400'} />
                      <div className="text-left">
                        <p className={`text-sm font-medium ${!darkMode ? 'text-indigo-700' : 'text-slate-700'}`}>Light</p>
                        <p className="text-xs text-slate-400">Clean and bright</p>
                      </div>
                    </button>
                    <button
                      onClick={() => setDarkMode(true)}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                        darkMode ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <Moon size={20} className={darkMode ? 'text-indigo-600' : 'text-slate-400'} />
                      <div className="text-left">
                        <p className={`text-sm font-medium ${darkMode ? 'text-indigo-700' : 'text-slate-700'}`}>Dark</p>
                        <p className="text-xs text-slate-400">Easy on the eyes</p>
                      </div>
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-700 mb-3">Accent Color</p>
                  <div className="flex gap-3">
                    {['#6366f1', '#3b82f6', '#ec4899', '#f59e0b', '#10b981', '#ef4444'].map(color => (
                      <button
                        key={color}
                        className="w-8 h-8 rounded-lg hover:scale-110 transition-transform"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

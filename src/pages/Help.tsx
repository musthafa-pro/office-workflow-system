import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HelpCircle, Search, BookOpen, MessageCircle, Video,
  ChevronDown, Mail, ExternalLink,
  Zap, Users, BarChart3
} from 'lucide-react';

const faqs = [
  {
    question: 'How do I create a new task?',
    answer: 'Click the "New Task" button in the top right corner of the Tasks page. Fill in the task details including title, description, priority, assignees, and due date. You can also add tags, notes, and set a color label for easy identification.',
  },
  {
    question: 'How do I assign tasks to team members?',
    answer: 'When creating or editing a task, use the "Assign To" section to select one or more team members. You can search and select multiple assignees. The assigned users will receive a notification automatically.',
  },
  {
    question: 'What are recurring tasks?',
    answer: 'Recurring tasks are tasks that repeat on a schedule (daily, weekly, or monthly). When creating a task, enable the "Recurring Task" option and select the pattern. The system will automatically create new instances based on your schedule.',
  },
  {
    question: 'How does the notification system work?',
    answer: 'You receive notifications for task assignments, due dates, overdue tasks, comments, and status changes. Notifications appear in the bell icon at the top of the page. You can customize notification preferences in Settings.',
  },
  {
    question: 'How do I track task progress?',
    answer: 'Each task has a progress bar that can be updated from 0% to 100%. You can update progress in the task detail view. The dashboard shows overall completion rates and team performance metrics.',
  },
  {
    question: 'What do the different priority levels mean?',
    answer: 'Low: Can be completed at leisure. Medium: Should be completed within the normal workflow. High: Requires attention and should be prioritized. Emergency: Critical tasks that need immediate action and will be highlighted in red.',
  },
  {
    question: 'How do I filter and search tasks?',
    answer: 'Use the search bar and filter panel on the Tasks page. You can filter by status, priority, type, department, team, assignee, date range, and overdue status. Save your frequently used filters for quick access.',
  },
  {
    question: 'Can I export task data?',
    answer: 'Yes, users with Admin or Manager roles can export task data. Go to Analytics and use the export option to download reports in CSV or PDF format.',
  },
];

const resources = [
  { icon: <BookOpen size={20} />, title: 'Documentation', desc: 'Complete user guide and API docs', color: 'bg-blue-50 text-blue-600' },
  { icon: <Video size={20} />, title: 'Video Tutorials', desc: 'Step-by-step video walkthroughs', color: 'bg-red-50 text-red-600' },
  { icon: <MessageCircle size={20} />, title: 'Community Forum', desc: 'Connect with other users', color: 'bg-emerald-50 text-emerald-600' },
  { icon: <Mail size={20} />, title: 'Email Support', desc: 'Get help from our support team', color: 'bg-amber-50 text-amber-600' },
];

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="text-center py-6">
        <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center mx-auto mb-4">
          <HelpCircle size={28} className="text-indigo-600" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Help Center</h1>
        <p className="text-sm text-slate-500 mt-1">Find answers and learn how to use TaskFlow Pro</p>
      </div>

      {/* Search */}
      <div className="relative max-w-lg mx-auto">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search for help..."
          className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-sm"
        />
      </div>

      {/* Resources */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {resources.map((resource, i) => (
          <motion.button
            key={resource.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-2xl p-5 border border-slate-200 hover:shadow-md transition-all text-left group"
          >
            <div className={`w-10 h-10 rounded-xl ${resource.color} flex items-center justify-center mb-3`}>
              {resource.icon}
            </div>
            <h3 className="text-sm font-semibold text-slate-800 group-hover:text-indigo-700 transition-colors">{resource.title}</h3>
            <p className="text-xs text-slate-400 mt-1">{resource.desc}</p>
          </motion.button>
        ))}
      </div>

      {/* Quick Guides */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: <Zap size={18} />, title: 'Getting Started', desc: 'Learn the basics in 5 minutes', items: ['Create your first task', 'Invite team members', 'Set up notifications'] },
          { icon: <Users size={18} />, title: 'Team Management', desc: 'Organize your team effectively', items: ['Create departments', 'Assign roles', 'Track performance'] },
          { icon: <BarChart3 size={18} />, title: 'Analytics', desc: 'Understand your productivity', items: ['View dashboards', 'Export reports', 'Track KPIs'] },
        ].map((guide, i) => (
          <motion.div
            key={guide.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="bg-white rounded-2xl p-5 border border-slate-200"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-indigo-500">{guide.icon}</span>
              <h3 className="text-sm font-semibold text-slate-800">{guide.title}</h3>
            </div>
            <p className="text-xs text-slate-400 mb-3">{guide.desc}</p>
            <ul className="space-y-1.5">
              {guide.items.map(item => (
                <li key={item} className="flex items-center gap-2 text-xs text-slate-600">
                  <ExternalLink size={10} className="text-slate-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* FAQs */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="font-semibold text-slate-800">Frequently Asked Questions</h3>
        </div>
        <div className="divide-y divide-slate-50">
          {filteredFaqs.map((faq, index) => (
            <div key={index} className="px-6">
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full flex items-center justify-between py-4 text-left group"
              >
                <span className="text-sm font-medium text-slate-800 group-hover:text-indigo-700 transition-colors pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  size={16}
                  className={`text-slate-400 shrink-0 transition-transform ${openFaq === index ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence>
                {openFaq === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="text-sm text-slate-600 pb-4 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        {filteredFaqs.length === 0 && (
          <div className="py-8 text-center">
            <Search size={24} className="text-slate-300 mx-auto mb-2" />
            <p className="text-sm text-slate-400">No results found for "{searchQuery}"</p>
          </div>
        )}
      </div>

      {/* Contact */}
      <div className="bg-gradient-to-r from-indigo-500 to-violet-600 rounded-2xl p-6 text-white">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold text-lg">Still need help?</h3>
            <p className="text-sm text-indigo-100 mt-1">Our support team is available 24/7 to assist you</p>
          </div>
          <button className="px-5 py-2.5 bg-white text-indigo-600 rounded-xl text-sm font-medium hover:bg-indigo-50 transition-colors shadow-sm">
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
}

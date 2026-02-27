import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  ClipboardList, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  MessageSquare, 
  FileText, 
  User, 
  LogOut,
  HardHat,
  Briefcase,
  TrendingUp,
  MapPin,
  Calendar
} from 'lucide-react';
import { motion } from 'motion/react';

type Role = 'client' | 'worker' | null;

const Dashboard = () => {
  const [role, setRole] = useState<Role>(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const clientData = {
    projects: [
      { id: 1, name: 'Bole Luxury Apartment', status: 'In Progress', progress: 65, nextMilestone: 'Interior Finishing', manager: 'Eng. Dawit' },
      { id: 2, name: 'Addis Office Complex', status: 'Planning', progress: 15, nextMilestone: 'Foundation Excavation', manager: 'Eng. Selam' }
    ],
    messages: [
      { id: 1, from: 'Belete Support', text: 'The site inspection report is ready for your review.', time: '2h ago' }
    ]
  };

  const workerData = {
    tasks: [
      { id: 1, title: 'Concrete Pouring - Section B', priority: 'High', status: 'Pending', location: 'Bole Site' },
      { id: 2, title: 'Safety Equipment Check', priority: 'Medium', status: 'Completed', location: 'Addis Site' },
      { id: 3, title: 'Material Delivery Log', priority: 'Low', status: 'In Progress', location: 'Bole Site' }
    ],
    attendance: { days: 22, late: 1, overtime: 12 }
  };

  if (!role) {
    return (
      <section className="min-h-screen pt-32 pb-20 bg-gray-50 dark:bg-brand-dark flex items-center justify-center px-4 transition-colors duration-300">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-brand-dark dark:text-white mb-4">Company Portal</h2>
            <p className="text-gray-500 dark:text-gray-400">Access your personalized dashboard to manage projects and tasks.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              whileHover={{ y: -10 }}
              onClick={() => setRole('client')}
              className="bg-white dark:bg-white/5 p-10 rounded-[40px] shadow-xl border border-gray-100 dark:border-white/10 cursor-pointer text-center group"
            >
              <div className="w-20 h-20 bg-brand-blue/10 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-blue transition-colors">
                <Briefcase className="text-brand-blue group-hover:text-white transition-colors" size={40} />
              </div>
              <h3 className="text-2xl font-bold text-brand-dark dark:text-white mb-4">Client Portal</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-8">Track your project progress, view invoices, and communicate with your project manager.</p>
              <div className="space-y-3">
                <button className="w-full bg-brand-blue text-white px-8 py-4 rounded-xl font-bold">Login as Client</button>
                <button 
                  onClick={(e) => { e.stopPropagation(); setIsRegistering(true); setRole('client'); }}
                  className="w-full bg-gray-50 dark:bg-white/5 text-brand-blue dark:text-blue-400 px-8 py-4 rounded-xl font-bold border border-brand-blue/10 hover:bg-blue-50 dark:hover:bg-white/10 transition-colors"
                >
                  Register as New Client
                </button>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -10 }}
              onClick={() => setRole('worker')}
              className="bg-white dark:bg-white/5 p-10 rounded-[40px] shadow-xl border border-gray-100 dark:border-white/10 cursor-pointer text-center group"
            >
              <div className="w-20 h-20 bg-brand-orange/10 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-orange transition-colors">
                <HardHat className="text-brand-orange group-hover:text-white transition-colors" size={40} />
              </div>
              <h3 className="text-2xl font-bold text-brand-dark dark:text-white mb-4">Worker Portal</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-8">Manage your daily tasks, report site progress, and view your work schedule.</p>
              <div className="space-y-3">
                <button className="w-full bg-brand-orange text-white px-8 py-4 rounded-xl font-bold">Login as Worker</button>
                <button 
                  onClick={(e) => { e.stopPropagation(); setIsRegistering(true); setRole('worker'); }}
                  className="w-full bg-gray-50 dark:bg-white/5 text-brand-orange dark:text-orange-400 px-8 py-4 rounded-xl font-bold border border-brand-orange/10 hover:bg-orange-50 dark:hover:bg-white/10 transition-colors"
                >
                  Register as New Worker
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  if (isRegistering) {
    return (
      <section className="min-h-screen pt-32 pb-20 bg-gray-50 dark:bg-brand-dark flex items-center justify-center px-4 transition-colors duration-300">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white dark:bg-white/5 p-10 rounded-[40px] shadow-2xl border border-gray-100 dark:border-white/10"
        >
          <div className="text-center mb-8">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${role === 'client' ? 'bg-brand-blue/10 text-brand-blue' : 'bg-brand-orange/10 text-brand-orange'}`}>
              {role === 'client' ? <Briefcase size={32} /> : <HardHat size={32} />}
            </div>
            <h3 className="text-2xl font-bold text-brand-dark dark:text-white">Create {role === 'client' ? 'Client' : 'Worker'} Account</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">Please fill in your details to register with Belete Construction.</p>
          </div>

          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsRegistering(false); }}>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Full Name</label>
              <input type="text" required className="w-full px-5 py-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 text-brand-dark dark:text-white focus:border-brand-orange outline-none" placeholder="Enter your name" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Email Address</label>
              <input type="email" required className="w-full px-5 py-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 text-brand-dark dark:text-white focus:border-brand-orange outline-none" placeholder="email@example.com" />
            </div>
            {role === 'worker' ? (
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Specialization</label>
                <select className="w-full px-5 py-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 text-brand-dark dark:text-white focus:border-brand-orange outline-none">
                  <option className="dark:bg-brand-dark">Masonry</option>
                  <option className="dark:bg-brand-dark">Electrical</option>
                  <option className="dark:bg-brand-dark">Plumbing</option>
                  <option className="dark:bg-brand-dark">General Labor</option>
                </select>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Company Name (Optional)</label>
                <input type="text" className="w-full px-5 py-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 text-brand-dark dark:text-white focus:border-brand-orange outline-none" placeholder="Your company" />
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Password</label>
              <input type="password" required className="w-full px-5 py-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 text-brand-dark dark:text-white focus:border-brand-orange outline-none" placeholder="••••••••" />
            </div>
            <button className={`w-full py-4 rounded-xl font-bold text-white mt-4 shadow-lg transition-all ${role === 'client' ? 'bg-brand-blue shadow-blue-500/20 hover:bg-blue-700' : 'bg-brand-orange shadow-orange-500/20 hover:bg-orange-600'}`}>
              Complete Registration
            </button>
            <button 
              type="button"
              onClick={() => { setIsRegistering(false); setRole(null); }}
              className="w-full py-3 rounded-xl font-bold text-gray-400 hover:text-gray-600 transition-colors"
            >
              Cancel
            </button>
          </form>
        </motion.div>
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-brand-dark pt-20 flex transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-white/5 border-r border-gray-200 dark:border-white/10 hidden lg:flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-10">
            <div className={`p-2 rounded-lg ${role === 'client' ? 'bg-brand-blue' : 'bg-brand-orange'}`}>
              {role === 'client' ? <Briefcase className="text-white" size={20} /> : <HardHat className="text-white" size={20} />}
            </div>
            <span className="font-bold text-brand-dark dark:text-white">{role === 'client' ? 'Client Panel' : 'Worker Panel'}</span>
          </div>

          <nav className="space-y-2">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'overview' ? (role === 'client' ? 'bg-brand-blue text-white' : 'bg-brand-orange text-white') : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'}`}
            >
              <LayoutDashboard size={20} /> Overview
            </button>
            <button 
              onClick={() => setActiveTab('projects')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'projects' ? (role === 'client' ? 'bg-brand-blue text-white' : 'bg-brand-orange text-white') : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'}`}
            >
              <ClipboardList size={20} /> {role === 'client' ? 'My Projects' : 'My Tasks'}
            </button>
            <button 
              onClick={() => setActiveTab('messages')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'messages' ? (role === 'client' ? 'bg-brand-blue text-white' : 'bg-brand-orange text-white') : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'}`}
            >
              <MessageSquare size={20} /> Messages
            </button>
            {role === 'client' && (
              <button 
                onClick={() => setActiveTab('billing')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'billing' ? 'bg-brand-blue text-white' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'}`}
              >
                <FileText size={20} /> Billing
              </button>
            )}
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-gray-100 dark:border-white/10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-white/10 flex items-center justify-center overflow-hidden">
              <User size={20} className="text-gray-500 dark:text-gray-400" />
            </div>
            <div>
              <p className="text-sm font-bold text-brand-dark dark:text-white">{role === 'client' ? 'Abebe Kebede' : 'Kassa Tadesse'}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{role}</p>
            </div>
          </div>
          <button 
            onClick={() => setRole(null)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
          >
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-brand-dark dark:text-white">Welcome back, {role === 'client' ? 'Abebe' : 'Kassa'}!</h2>
            <p className="text-gray-500 dark:text-gray-400">Here's what's happening with your {role === 'client' ? 'projects' : 'tasks'} today.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-white dark:bg-white/5 p-3 rounded-xl shadow-sm border border-gray-100 dark:border-white/10 flex items-center gap-2">
              <Calendar size={18} className="text-gray-400" />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
          </div>
        </header>

        {role === 'client' ? (
          <div className="space-y-8">
            {/* Client Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-white/5 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-white/10">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-blue-50 dark:bg-blue-500/10 rounded-xl text-brand-blue"><TrendingUp size={24} /></div>
                  <span className="text-xs font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-lg">+12%</span>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">Total Investment</p>
                <h4 className="text-2xl font-bold text-brand-dark dark:text-white">ETB 4.2M</h4>
              </div>
              <div className="bg-white dark:bg-white/5 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-white/10">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-orange-50 dark:bg-orange-500/10 rounded-xl text-brand-orange"><Clock size={24} /></div>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">Active Projects</p>
                <h4 className="text-2xl font-bold text-brand-dark dark:text-white">2 Projects</h4>
              </div>
              <div className="bg-white dark:bg-white/5 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-white/10">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 rounded-xl text-emerald-500"><CheckCircle2 size={24} /></div>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">Completed Milestones</p>
                <h4 className="text-2xl font-bold text-brand-dark dark:text-white">18 Tasks</h4>
              </div>
            </div>

            {/* Project Status */}
            <div className="bg-white dark:bg-white/5 rounded-[32px] shadow-sm border border-gray-100 dark:border-white/10 overflow-hidden">
              <div className="p-6 border-b border-gray-100 dark:border-white/10 flex justify-between items-center">
                <h3 className="font-bold text-xl dark:text-white">Project Status</h3>
                <button className="text-brand-blue font-bold text-sm">View All</button>
              </div>
              <div className="p-6">
                <div className="space-y-8">
                  {clientData.projects.map(project => (
                    <div key={project.id} className="space-y-3">
                      <div className="flex justify-between items-end">
                        <div>
                          <h4 className="font-bold text-brand-dark dark:text-white">{project.name}</h4>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Manager: {project.manager}</p>
                        </div>
                        <span className="text-sm font-bold text-brand-blue bg-blue-50 dark:bg-blue-500/10 px-3 py-1 rounded-full">{project.status}</span>
                      </div>
                      <div className="h-3 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${project.progress}%` }}
                          className="h-full bg-brand-blue"
                        ></motion.div>
                      </div>
                      <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-wider">
                        <span>Next: {project.nextMilestone}</span>
                        <span>{project.progress}% Complete</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Worker Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-white/5 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-white/10">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-orange-50 dark:bg-orange-500/10 rounded-xl text-brand-orange"><ClipboardList size={24} /></div>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">Tasks Today</p>
                <h4 className="text-2xl font-bold text-brand-dark dark:text-white">3 Assigned</h4>
              </div>
              <div className="bg-white dark:bg-white/5 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-white/10">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-blue-50 dark:bg-blue-500/10 rounded-xl text-brand-blue"><Clock size={24} /></div>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">Hours Worked (Month)</p>
                <h4 className="text-2xl font-bold text-brand-dark dark:text-white">176 Hours</h4>
              </div>
              <div className="bg-white dark:bg-white/5 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-white/10">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 rounded-xl text-emerald-500"><CheckCircle2 size={24} /></div>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">Safety Rating</p>
                <h4 className="text-2xl font-bold text-brand-dark dark:text-white">98%</h4>
              </div>
            </div>

            {/* Task List */}
            <div className="bg-white dark:bg-white/5 rounded-[32px] shadow-sm border border-gray-100 dark:border-white/10 overflow-hidden">
              <div className="p-6 border-b border-gray-100 dark:border-white/10">
                <h3 className="font-bold text-xl dark:text-white">Daily Tasks</h3>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-white/10">
                {workerData.tasks.map(task => (
                  <div key={task.id} className="p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${task.status === 'Completed' ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-500' : 'bg-orange-50 dark:bg-orange-500/10 text-brand-orange'}`}>
                        {task.status === 'Completed' ? <CheckCircle2 size={24} /> : <Clock size={24} />}
                      </div>
                      <div>
                        <h4 className="font-bold text-brand-dark dark:text-white">{task.title}</h4>
                        <div className="flex items-center gap-3 text-xs text-gray-400 mt-1">
                          <span className="flex items-center gap-1"><MapPin size={12} /> {task.location}</span>
                          <span className={`px-2 py-0.5 rounded-md font-bold uppercase ${task.priority === 'High' ? 'bg-red-50 dark:bg-red-500/10 text-red-500' : 'bg-gray-100 dark:bg-white/10 text-gray-500 dark:text-gray-400'}`}>{task.priority} Priority</span>
                        </div>
                      </div>
                    </div>
                    <button className={`px-6 py-2 rounded-xl font-bold text-sm transition-all ${task.status === 'Completed' ? 'bg-gray-100 dark:bg-white/10 text-gray-400 cursor-not-allowed' : 'bg-brand-orange text-white hover:bg-orange-600'}`}>
                      {task.status === 'Completed' ? 'Done' : 'Update Status'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;

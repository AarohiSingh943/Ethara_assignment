import { useState, useEffect } from 'react';
import { CheckCircle2, Clock, ListTodo, AlertCircle } from 'lucide-react';

export default function Dashboard({ user }: { user: any }) {
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    inProgress: 0,
    todo: 0,
    overdue: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // In a real app, you'd have a dedicated stats endpoint. 
        // For simplicity, we'll fetch all projects and then tasks.
        const projectsRes = await fetch('/api/projects', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        const projects = await projectsRes.json();
        
        let allTasks: any[] = [];
        for (const project of projects) {
          const tasksRes = await fetch(`/api/tasks/project/${project._id}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
          });
          const tasks = await tasksRes.json();
          allTasks = [...allTasks, ...tasks];
        }

        const now = new Date();
        setStats({
          total: allTasks.length,
          completed: allTasks.filter(t => t.status === 'Completed').length,
          inProgress: allTasks.filter(t => t.status === 'In Progress').length,
          todo: allTasks.filter(t => t.status === 'To Do').length,
          overdue: allTasks.filter(t => t.status !== 'Completed' && t.dueDate && new Date(t.dueDate) < now).length
        });
      } catch (err) {
        console.error('Failed to fetch stats', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const cards = [
    { title: 'Total Tasks', value: stats.total, icon: ListTodo, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { title: 'Completed', value: stats.completed, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'In Progress', value: stats.inProgress, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { title: 'Overdue', value: stats.overdue, icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' }
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Welcome, {user.name}</h1>
        <p className="text-slate-500">Here's what's happening with your projects today.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-32 bg-white rounded-xl border border-slate-200"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card) => (
            <div key={card.title} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-shadow hover:shadow-md">
              <div className="flex items-center justify-between mb-4">
                <div className={`${card.bg} p-2 rounded-lg`}>
                  <card.icon className={`${card.color} w-6 h-6`} />
                </div>
                <span className="text-2xl font-bold text-slate-900">{card.value}</span>
              </div>
              <h3 className="text-sm font-medium text-slate-600">{card.title}</h3>
            </div>
          ))}
        </div>
      )}

      {/* Quick Tips or Recent Activity could go here */}
      <div className="mt-12 bg-indigo-900 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-lg">
          <h2 className="text-2xl font-bold mb-2">Team Productivity is key</h2>
          <p className="text-indigo-100 opacity-80 mb-6">
            Assign tasks to team members and track their progress in real-time. 
            Stay ahead of deadlines and keep everyone in sync.
          </p>
          <a href="/projects" className="inline-flex items-center justify-center px-6 py-3 bg-white text-indigo-900 font-bold rounded-lg hover:bg-opacity-90 transition-all">
            View Projects
          </a>
        </div>
        <FolderKanban className="absolute right-[-20px] bottom-[-20px] w-64 h-64 text-white opacity-10 rotate-12" />
      </div>
    </div>
  );
}

// Re-using icon for background
import { FolderKanban } from 'lucide-react';

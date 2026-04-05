import React from 'react';
import { 
  Calendar, 
  Download, 
  CheckCircle2, 
  Clock, 
  Users, 
  Filter, 
  ArrowUpDown,
  Timer,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

const velocityData = [
  { name: 'Mon', completed: 40, planned: 60 },
  { name: 'Tue', completed: 75, planned: 70 },
  { name: 'Wed', completed: 90, planned: 85 },
  { name: 'Thu', completed: 65, planned: 80 },
  { name: 'Fri', completed: 85, planned: 75 },
  { name: 'Sat', completed: 30, planned: 40 },
  { name: 'Sun', completed: 20, planned: 30 },
];

const teamWorkload = [
  { name: "Sarah Jenkins", tasks: 18, progress: 85, img: "https://picsum.photos/seed/sarah/100/100", color: "bg-primary" },
  { name: "David Chen", tasks: 12, progress: 55, img: "https://picsum.photos/seed/david/100/100", color: "bg-primary" },
  { name: "Elena Rodriguez", tasks: 22, progress: 95, img: "https://picsum.photos/seed/elena/100/100", color: "bg-error" },
  { name: "James Wilson", tasks: 9, progress: 40, img: "https://picsum.photos/seed/james/100/100", color: "bg-primary" },
];

const taskMetrics = [
  { name: "Mobile API Integration", user: "S. Jenkins", time: "14.5 hrs", complexity: "HIGH", status: "Done", img: "https://picsum.photos/seed/sarah/100/100" },
  { name: "UI Component Library Audit", user: "D. Chen", time: "8.2 hrs", complexity: "MEDIUM", status: "In Review", img: "https://picsum.photos/seed/david/100/100" },
  { name: "Quarterly Security Patch", user: "J. Wilson", time: "22.0 hrs", complexity: "CRITICAL", status: "Done", img: "https://picsum.photos/seed/james/100/100" },
];

export const Reports = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 space-y-10"
    >
      <header>
        <div className="flex justify-between items-end">
          <div>
            <h1 className="font-headline text-4xl font-extrabold text-primary tracking-tight mb-2">Team Intelligence</h1>
            <p className="text-on-surface-variant font-body">Performance metrics and productivity insights for Q3 2024</p>
          </div>
          <div className="flex gap-3">
            <button className="bg-surface-container-highest text-on-surface px-4 py-2 rounded-full font-label text-sm font-bold flex items-center gap-2 hover:bg-surface-container-high transition-colors">
              <Calendar className="w-4 h-4" />
              Last 30 Days
            </button>
            <button className="bg-tertiary-fixed text-on-tertiary-fixed px-6 py-2 rounded-full font-label text-sm font-bold flex items-center gap-2 shadow-sm hover:scale-95 transition-transform">
              <Download className="w-4 h-4" />
              Export Report
            </button>
          </div>
        </div>
      </header>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-lowest p-6 rounded-xl transition-all hover:shadow-md group border border-transparent hover:border-outline-variant/10">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 rounded-lg bg-secondary-container text-primary">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <span className="text-tertiary-container text-[10px] font-bold bg-tertiary-fixed px-2 py-1 rounded flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +12.5%
            </span>
          </div>
          <h3 className="text-on-surface-variant font-label text-sm font-medium mb-1">Tasks Completed</h3>
          <p className="text-3xl font-headline font-bold text-primary">1,284</p>
          <div className="mt-4 h-1.5 w-full bg-secondary-container rounded-full overflow-hidden">
            <div className="h-full bg-tertiary-container rounded-full" style={{ width: '78%' }}></div>
          </div>
          <p className="text-[10px] font-bold text-on-surface-variant mt-2 text-right uppercase tracking-wider opacity-60">78% of monthly goal</p>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-xl transition-all hover:shadow-md border border-transparent hover:border-outline-variant/10">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 rounded-lg bg-primary-container text-on-primary">
              <Clock className="w-5 h-5" />
            </div>
            <span className="text-error text-[10px] font-bold bg-error-container px-2 py-1 rounded flex items-center gap-1">
              <TrendingDown className="w-3 h-3" /> -4.2%
            </span>
          </div>
          <h3 className="text-on-surface-variant font-label text-sm font-medium mb-1">Avg. Completion Time</h3>
          <p className="text-3xl font-headline font-bold text-primary">4.2 <span className="text-sm font-normal text-on-surface-variant">days</span></p>
          <div className="mt-4 flex gap-1">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className={cn("h-2 w-full rounded-sm", i === 4 ? "bg-tertiary-container" : "bg-tertiary-container/20")}></div>
            ))}
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-xl transition-all hover:shadow-md border border-transparent hover:border-outline-variant/10">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-on-surface-variant text-[10px] font-bold bg-surface-container-highest px-2 py-1 rounded uppercase tracking-widest">Stable</span>
          </div>
          <h3 className="text-on-surface-variant font-label text-sm font-medium mb-1">Team Utilization</h3>
          <p className="text-3xl font-headline font-bold text-primary">92%</p>
          <div className="flex -space-x-2 mt-4">
            {[1, 2, 3].map(i => (
              <img key={i} className="w-8 h-8 rounded-full border-2 border-surface-container-lowest object-cover" src={`https://picsum.photos/seed/util${i}/100/100`} alt="Team" referrerPolicy="no-referrer" />
            ))}
            <div className="w-8 h-8 rounded-full border-2 border-surface-container-lowest bg-surface-container-highest flex items-center justify-center text-[10px] font-bold text-on-surface-variant">+12</div>
          </div>
        </div>
      </div>

      {/* Main Chart Area */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest p-8 rounded-xl min-h-[400px] flex flex-col shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="font-headline text-xl font-bold text-primary tracking-tight">Velocity Over Time</h2>
              <p className="text-on-surface-variant text-xs font-medium">Comparison of completed vs planned tasks</p>
            </div>
          </div>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={velocityData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e0e3e5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#43474e', fontSize: 12, fontWeight: 500 }} dy={10} />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: 'rgba(0, 32, 69, 0.05)' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '20px', fontSize: '12px', fontWeight: 500 }} />
                <Bar dataKey="completed" fill="#002045" radius={[4, 4, 0, 0]} barSize={20} name="Completed" />
                <Bar dataKey="planned" fill="#a5eff0" radius={[4, 4, 0, 0]} barSize={20} name="Planned" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Team Workload Sidebar */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          <div className="bg-surface-container-lowest p-6 rounded-xl flex-1 shadow-sm">
            <h2 className="font-headline text-lg font-bold text-primary mb-6 tracking-tight">Workload Balance</h2>
            <div className="space-y-6">
              {teamWorkload.map((member, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <img className="w-6 h-6 rounded-full object-cover" src={member.img} alt={member.name} referrerPolicy="no-referrer" />
                      <span className="text-sm font-bold text-primary">{member.name}</span>
                    </div>
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">{member.tasks} tasks</span>
                  </div>
                  <div className="h-1.5 w-full bg-secondary-container rounded-full overflow-hidden">
                    <div className={cn("h-full rounded-full transition-all duration-1000", member.color)} style={{ width: `${member.progress}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 text-primary font-bold text-[10px] uppercase tracking-widest py-3 rounded-lg border border-outline-variant/20 hover:bg-surface-container-high transition-colors">
              View Full Capacity Detail
            </button>
          </div>
        </div>
      </div>

      {/* Milestone Banner */}
      <div className="bg-primary text-on-primary rounded-xl overflow-hidden relative min-h-[160px] flex items-center p-8 shadow-lg">
        <div className="relative z-10 max-w-2xl">
          <span className="bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold px-3 py-1 rounded-full mb-4 inline-block tracking-widest uppercase">Quarterly Milestone</span>
          <h2 className="font-headline text-2xl font-bold mb-2 leading-tight">Team Efficiency has peaked at 94% this week.</h2>
          <p className="text-on-primary/70 font-body text-sm leading-relaxed">Project "Aura Infrastructure" is moving 3 days ahead of schedule due to the recent workflow optimization.</p>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 pointer-events-none">
          <img className="h-full w-full object-cover grayscale" src="https://picsum.photos/seed/data/800/400" alt="Data" referrerPolicy="no-referrer" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary to-transparent z-0"></div>
      </div>

      {/* Detail Table */}
      <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-outline-variant/10">
        <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
          <h2 className="font-headline text-lg font-bold text-primary tracking-tight">Recent Task Metrics</h2>
          <div className="flex gap-2">
            <button className="p-2 rounded-lg bg-surface-container-highest hover:bg-surface-container-high transition-colors">
              <Filter className="w-4 h-4 text-on-surface-variant" />
            </button>
            <button className="p-2 rounded-lg bg-surface-container-highest hover:bg-surface-container-high transition-colors">
              <ArrowUpDown className="w-4 h-4 text-on-surface-variant" />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left font-body text-sm">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant font-bold text-[10px] uppercase tracking-widest">
                <th className="px-6 py-4">Task Name</th>
                <th className="px-6 py-4">Assigned To</th>
                <th className="px-6 py-4">Time Spent</th>
                <th className="px-6 py-4">Complexity</th>
                <th className="px-6 py-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {taskMetrics.map((task, i) => (
                <tr key={i} className="hover:bg-surface-container-low transition-colors group">
                  <td className="px-6 py-4 font-bold text-primary">{task.name}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <img className="w-6 h-6 rounded-full object-cover" src={task.img} alt={task.user} referrerPolicy="no-referrer" />
                      <span className="font-medium text-on-surface">{task.user}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-on-surface-variant font-medium">{task.time}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-0.5 text-[10px] font-bold rounded tracking-wider",
                      task.complexity === 'CRITICAL' ? "bg-error-container text-error" : "bg-primary/10 text-primary"
                    )}>
                      {task.complexity}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={cn(
                      "flex items-center justify-end gap-1 font-bold text-xs",
                      task.status === 'Done' ? "text-tertiary-container" : "text-primary"
                    )}>
                      {task.status === 'Done' ? <CheckCircle2 className="w-3 h-3" /> : <Timer className="w-3 h-3" />}
                      {task.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-surface-container-low/30 flex justify-center border-t border-outline-variant/10">
          <button className="text-on-surface-variant text-[10px] font-bold hover:text-primary transition-colors uppercase tracking-widest">
            Load More Data
          </button>
        </div>
      </div>
    </motion.div>
  );
};

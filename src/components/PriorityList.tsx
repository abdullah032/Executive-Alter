import { ChevronRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Link } from 'react-router-dom';

const priorities = [
  {
    id: 1,
    project: "PROJECT ALPHA",
    title: "Refactor authentication module",
    date: "Due Oct 24",
    progress: 75,
    tagColor: "bg-primary-container/10 text-primary",
  },
  {
    id: 2,
    project: "DESIGN SYSTEM",
    title: "Audit typography accessibility",
    date: "Due Today",
    progress: 30,
    tagColor: "bg-secondary-container/30 text-secondary",
  }
];

export const PriorityList = () => {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-headline font-bold text-on-surface tracking-tight">Recent Priorities</h3>
        <div className="flex space-x-2 bg-surface-container-low p-1 rounded-full">
          <button className="px-4 py-1.5 bg-surface-container-lowest shadow-sm rounded-full text-xs font-bold text-primary">Active</button>
          <button className="px-4 py-1.5 hover:bg-surface-container-high rounded-full text-xs font-bold text-on-surface-variant transition-colors">Paused</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {priorities.map((task) => (
          <Link 
            key={task.id} 
            to={`/tasks/${task.id}`}
            className="bg-surface-container-lowest p-6 rounded-xl hover:bg-surface-container-high transition-all duration-300 cursor-pointer group border border-transparent hover:border-outline-variant/10 block"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className={cn("px-2 py-0.5 text-[10px] font-bold rounded tracking-wider", task.tagColor)}>
                    {task.project}
                  </span>
                  <span className="text-xs text-on-surface-variant font-medium">{task.date}</span>
                </div>
                <h4 className="text-lg font-bold text-primary group-hover:text-on-surface transition-colors font-headline">
                  {task.title}
                </h4>
              </div>
              <ChevronRight className="w-5 h-5 text-on-surface-variant group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="mt-6">
              <div className="flex justify-between items-end mb-2">
                <span className="text-xs font-semibold text-on-surface-variant">Progress</span>
                <span className="text-xs font-bold text-primary">{task.progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-secondary-container rounded-full overflow-hidden">
                <div 
                  className="h-full bg-tertiary-container rounded-full transition-all duration-1000 ease-out" 
                  style={{ width: `${task.progress}%` }}
                ></div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

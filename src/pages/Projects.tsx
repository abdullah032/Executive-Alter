import React from 'react';
import { 
  Folder, 
  Users, 
  Calendar, 
  MoreVertical, 
  Plus, 
  Search,
  Filter,
  ChevronRight,
  Clock
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { Link } from 'react-router-dom';

const projects = [
  {
    id: 'alpha',
    name: "Project Alpha",
    category: "Infrastructure",
    description: "Refactoring the core authentication and authorization modules for high-scale performance.",
    progress: 75,
    status: "Active",
    dueDate: "Oct 24, 2023",
    team: [1, 2, 3, 4],
    color: "bg-primary"
  },
  {
    id: 'design-system',
    name: "Design System",
    category: "Product Design",
    description: "Auditing typography accessibility and implementing the new Executive Atelier visual language.",
    progress: 30,
    status: "Active",
    dueDate: "Today",
    team: [2, 5, 6],
    color: "bg-secondary"
  },
  {
    id: 'aura',
    name: "Aura Infrastructure",
    category: "Cloud Services",
    description: "Migrating legacy database clusters to the new distributed Aura architecture.",
    progress: 10,
    status: "Active",
    dueDate: "Nov 15, 2023",
    team: [1, 3, 7],
    color: "bg-tertiary-container"
  },
  {
    id: 'marketing-q4',
    name: "Marketing Q4",
    category: "Growth",
    description: "Planning and asset creation for the upcoming year-end global marketing campaign.",
    progress: 0,
    status: "On Hold",
    dueDate: "Dec 01, 2023",
    team: [4, 8],
    color: "bg-surface-container-highest"
  },
  {
    id: 'legacy-migration',
    name: "Legacy Migration",
    category: "Maintenance",
    description: "Final phase of decommissioning the v1.0 API endpoints and migrating all users.",
    progress: 100,
    status: "Completed",
    dueDate: "Completed",
    team: [1, 5],
    color: "bg-tertiary-fixed"
  }
];

const ProjectCard = ({ project }: { project: typeof projects[0], key?: string }) => {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="bg-surface-container-lowest p-8 rounded-xl shadow-sm hover:shadow-md transition-all group border border-transparent hover:border-outline-variant/10 flex flex-col h-full"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant opacity-60">
            {project.category}
          </span>
          <h3 className="text-xl font-headline font-bold text-primary tracking-tight group-hover:text-on-surface transition-colors">
            {project.name}
          </h3>
        </div>
        <button className="p-2 rounded-lg hover:bg-surface-container-high transition-colors">
          <MoreVertical className="w-4 h-4 text-on-surface-variant" />
        </button>
      </div>

      <p className="text-sm text-on-surface-variant font-body leading-relaxed mb-8 flex-grow">
        {project.description}
      </p>

      <div className="space-y-6">
        <div>
          <div className="flex justify-between items-end mb-2">
            <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Progress</span>
            <span className="text-xs font-bold text-primary">{project.progress}%</span>
          </div>
          <div className="w-full h-1.5 bg-secondary-container rounded-full overflow-hidden">
            <div 
              className={cn("h-full rounded-full transition-all duration-1000", project.status === 'Completed' ? 'bg-tertiary-container' : 'bg-primary')} 
              style={{ width: `${project.progress}%` }}
            ></div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-outline-variant/10">
          <div className="flex -space-x-2">
            {project.team.map((id) => (
              <img 
                key={id}
                className="w-8 h-8 rounded-full border-2 border-surface-container-lowest object-cover" 
                src={`https://picsum.photos/seed/team${id}/100/100`}
                alt="Team member"
                referrerPolicy="no-referrer"
              />
            ))}
          </div>
          <div className="flex items-center gap-2 text-on-surface-variant">
            <Clock className="w-3 h-3" />
            <span className="text-[10px] font-bold uppercase tracking-wider">{project.dueDate}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const Projects = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 space-y-10"
    >
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="font-headline text-4xl font-extrabold text-primary tracking-tight mb-2">Project Portfolio</h1>
          <p className="text-on-surface-variant font-body">Managing {projects.length} active initiatives across the workspace</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
            <input 
              type="text" 
              placeholder="Filter projects..." 
              className="bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 text-sm w-64 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
            />
          </div>
          <Link 
            to="/projects/new"
            className="bg-primary text-on-primary px-6 py-2 rounded-full font-label text-sm font-bold flex items-center gap-2 shadow-lg hover:opacity-90 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            New Project
          </Link>
        </div>
      </header>

      <div className="flex items-center gap-6 border-b border-outline-variant/10 pb-4">
        {['All Projects', 'Active', 'On Hold', 'Completed'].map((tab, i) => (
          <button 
            key={tab} 
            className={cn(
              "text-sm font-bold tracking-tight transition-colors relative pb-4",
              i === 0 ? "text-primary" : "text-on-surface-variant hover:text-primary"
            )}
          >
            {tab}
            {i === 0 && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full"></div>}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </motion.div>
  );
};

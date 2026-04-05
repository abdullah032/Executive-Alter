import React from 'react';
import { 
  LayoutDashboard, 
  Kanban, 
  BarChart3, 
  FolderOpen, 
  Plus, 
  Archive, 
  HelpCircle,
  LayoutGrid
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Link, useLocation } from 'react-router-dom';
import { openCreateTaskModal } from '../App';

interface NavItemProps {
  icon: React.ElementType;
  label: string;
  to: string;
}

const NavItem = ({ icon: Icon, label, to }: NavItemProps) => {
  const location = useLocation();
  const active = location.pathname === to;

  return (
    <Link
      to={to}
      className={cn(
        "flex items-center px-6 py-3 transition-all duration-200 group",
        active 
          ? "text-primary font-semibold border-l-4 border-primary bg-surface-container-high/50" 
          : "text-on-surface-variant hover:bg-surface-container-high/30"
      )}
    >
      <Icon className={cn("w-5 h-5 mr-3", active ? "text-primary" : "text-on-surface-variant group-hover:text-primary")} />
      <span className="text-sm tracking-tight">{label}</span>
    </Link>
  );
};

export const Sidebar = () => {
  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-surface-container-low flex flex-col py-6 z-50 border-r border-outline-variant/10">
      <div className="px-6 mb-8 flex items-center space-x-3">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center overflow-hidden">
          <LayoutGrid className="text-on-primary w-6 h-6" />
        </div>
        <div>
          <p className="text-primary font-bold font-headline tracking-tight">Project Workspace</p>
          <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold opacity-60">Premium Tier</p>
        </div>
      </div>

      <nav className="flex-grow space-y-1">
        <NavItem icon={LayoutDashboard} label="Dashboard" to="/" />
        <NavItem icon={Kanban} label="Kanban" to="/kanban" />
        <NavItem icon={BarChart3} label="Reports" to="/reports" />
        <NavItem icon={FolderOpen} label="Projects" to="/projects" />
      </nav>

      <div className="px-6 mb-6">
        <button 
          onClick={openCreateTaskModal}
          className="w-full bg-primary text-on-primary font-semibold py-3 px-4 rounded-full flex items-center justify-center space-x-2 shadow-lg hover:opacity-90 transition-all active:scale-95"
        >
          <Plus className="w-5 h-5" />
          <span className="text-sm">Create Task</span>
        </button>
      </div>

      <div className="mt-auto pt-4 border-t border-outline-variant/10">
        <NavItem icon={Archive} label="Archived" to="/archived" />
        <NavItem icon={HelpCircle} label="Help" to="/help" />
      </div>
    </aside>
  );
};

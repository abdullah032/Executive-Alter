import React from 'react';
import { 
  Plus, 
  MoreHorizontal, 
  ExternalLink, 
  Calendar, 
  Paperclip, 
  MessageSquare, 
  Clock, 
  CheckCircle2, 
  ShieldCheck 
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { Link } from 'react-router-dom';
import { openCreateTaskModal } from '../App';

const KanbanCard = ({ 
  priority, 
  title, 
  date, 
  files, 
  comments, 
  progress, 
  assignee, 
  status,
  isCompleted = false 
}: any) => {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className={cn(
        "bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-all group cursor-pointer border-l-4 border-transparent",
        isCompleted && "opacity-60 hover:opacity-100",
        status === 'low' && "border-tertiary-fixed"
      )}
    >
      <div className="flex justify-between items-start mb-4">
        <span className={cn(
          "px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider",
          priority === 'High' && "bg-error-container text-error",
          priority === 'Medium' && "bg-secondary-container text-primary",
          priority === 'Low' && "bg-tertiary-fixed text-on-tertiary-fixed",
          isCompleted && "bg-surface-container-highest text-on-surface-variant"
        )}>
          {isCompleted ? 'Completed' : priority}
        </span>
        {isCompleted ? (
          <CheckCircle2 className="w-5 h-5 text-tertiary-container" />
        ) : (
          <ExternalLink className="w-4 h-4 text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity" />
        )}
      </div>
      
      <h4 className={cn(
        "font-headline font-semibold text-primary leading-tight mb-4",
        isCompleted && "line-through"
      )}>
        {title}
      </h4>

      {progress !== undefined && (
        <div className="mb-4">
          <div className="flex justify-between mb-1">
            <span className="text-[10px] font-bold text-on-surface-variant">Progress</span>
            <span className="text-[10px] font-bold text-on-surface-variant">{progress}%</span>
          </div>
          <div className="w-full h-1 bg-secondary-container rounded-full overflow-hidden">
            <div className="h-full bg-tertiary-container rounded-full" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-on-surface-variant">
          {date && (
            <>
              <Calendar className="w-3 h-3" />
              <span className="text-[10px] font-bold">{date}</span>
            </>
          )}
          {files && (
            <>
              <Paperclip className="w-3 h-3" />
              <span className="text-[10px] font-bold">{files} Files</span>
            </>
          )}
          {comments && (
            <>
              <MessageSquare className="w-3 h-3" />
              <span className="text-[10px] font-bold">{comments}</span>
            </>
          )}
          {status === 'urgent' && (
            <div className="flex items-center gap-1 text-error">
              <Clock className="w-3 h-3" />
              <span className="text-[10px] font-bold">Due in 2h</span>
            </div>
          )}
          {isCompleted && (
            <div className="flex items-center gap-1 text-tertiary-container">
              <ShieldCheck className="w-3 h-3" />
              <span className="text-[10px] font-bold uppercase tracking-tighter">Approved</span>
            </div>
          )}
        </div>
        <img 
          src={assignee} 
          alt="Assignee" 
          className={cn("w-6 h-6 rounded-full ring-2 ring-surface-container-low object-cover", isCompleted && "grayscale")}
          referrerPolicy="no-referrer"
        />
      </div>
    </motion.div>
  );
};

const KanbanColumn = ({ title, count, color, children }: any) => {
  return (
    <section className="bg-surface-container-low rounded-xl p-4 min-h-[716px] flex flex-col">
      <div className="flex items-center justify-between mb-6 px-2">
        <div className="flex items-center gap-2">
          <span className={cn("w-2 h-2 rounded-full", color)}></span>
          <h3 className="font-headline font-bold text-on-surface tracking-tight">{title}</h3>
          <span className="bg-surface-container-highest text-on-surface-variant px-2 py-0.5 rounded text-[10px] font-bold">
            {count}
          </span>
        </div>
        <button className="text-on-surface-variant hover:text-primary transition-colors">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>
      
      <div className="space-y-4 flex-grow">
        <button 
          onClick={openCreateTaskModal}
          className="w-full py-4 bg-surface-container-lowest/50 border-2 border-dashed border-outline-variant/30 rounded-xl flex items-center justify-center gap-2 text-on-surface-variant hover:bg-surface-container-lowest hover:border-primary/20 transition-all group"
        >
          <Plus className="w-4 h-4 group-hover:scale-125 transition-transform" />
          <span className="font-label text-sm font-bold">New Task</span>
        </button>
        {children}
      </div>
    </section>
  );
};

export const KanbanBoard = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8"
    >
      <header className="mb-10">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-on-surface-variant font-label text-xs font-bold mb-1 uppercase tracking-widest opacity-60">
              Workspace / Kanban
            </p>
            <h2 className="text-4xl font-headline font-extrabold text-primary tracking-tight leading-tight">
              Active Sprints
            </h2>
          </div>
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <img 
                key={i}
                className="w-10 h-10 rounded-full border-4 border-surface object-cover" 
                src={`https://picsum.photos/seed/kanban${i}/100/100`}
                alt="Team member"
                referrerPolicy="no-referrer"
              />
            ))}
            <div className="w-10 h-10 rounded-full border-4 border-surface bg-surface-container-highest flex items-center justify-center text-xs font-bold text-on-surface-variant">
              +4
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <KanbanColumn title="To Do" count={3} color="bg-primary-container">
          <KanbanCard 
            priority="High"
            title="Finalize Architectural Specs for Q4 Release"
            date="Oct 12"
            assignee="https://picsum.photos/seed/user1/100/100"
          />
          <KanbanCard 
            priority="Medium"
            title="Review Brand Identity Guidelines"
            files={2}
            assignee="https://picsum.photos/seed/user2/100/100"
          />
        </KanbanColumn>

        <KanbanColumn title="In Progress" count={2} color="bg-tertiary-container">
          <KanbanCard 
            priority="High"
            title="Frontend Integration: Asset Pipeline"
            progress={65}
            comments={8}
            assignee="https://picsum.photos/seed/user3/100/100"
          />
          <KanbanCard 
            priority="Low"
            title="Weekly Stakeholder Sync Documentation"
            status="urgent"
            assignee="https://picsum.photos/seed/user4/100/100"
          />
        </KanbanColumn>

        <KanbanColumn title="Done" count={12} color="bg-on-tertiary-container">
          <KanbanCard 
            isCompleted
            title="Draft Pitch Deck for Investor Board"
            assignee="https://picsum.photos/seed/user5/100/100"
          />
        </KanbanColumn>
      </div>
    </motion.div>
  );
};

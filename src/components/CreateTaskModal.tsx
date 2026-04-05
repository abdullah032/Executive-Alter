import React from 'react';
import { X, Paperclip, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface CreateTaskModalProps {
  onClose: () => void;
}

export const CreateTaskModal = ({ onClose }: CreateTaskModalProps) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-primary/20 backdrop-blur-sm"
        />
        
        {/* Modal Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl bg-surface-container-lowest rounded-[2rem] shadow-2xl overflow-hidden border border-outline-variant/10"
        >
          {/* Header */}
          <div className="px-8 py-6 flex items-center justify-between bg-surface-container-low border-b border-outline-variant/10">
            <div>
              <h2 className="text-xl font-headline font-extrabold text-primary tracking-tight">New Assignment</h2>
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest opacity-60">Drafting task for Project Alpha</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-surface-container-high rounded-full transition-colors text-on-surface-variant"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form className="p-8 space-y-6" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
            {/* Task Name */}
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-headline">Task Name</label>
              <input 
                className="w-full px-6 py-4 bg-surface-container-highest border-none rounded-full focus:ring-2 focus:ring-primary/20 text-primary font-bold placeholder:text-on-surface-variant/30 outline-none transition-all" 
                placeholder="e.g., Finalize Brand Identity" 
                type="text"
                autoFocus
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              {/* Assignee */}
              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-headline">Assignee</label>
                <div className="flex items-center gap-2 p-2 bg-surface-container-highest rounded-full border border-outline-variant/10">
                  <div className="flex -space-x-2 ml-2">
                    {[1, 2, 3].map(i => (
                      <img 
                        key={i}
                        className="w-8 h-8 rounded-full ring-2 ring-surface-container-lowest object-cover" 
                        src={`https://picsum.photos/seed/assignee${i}/100/100`}
                        alt="Assignee"
                        referrerPolicy="no-referrer"
                      />
                    ))}
                  </div>
                  <button 
                    type="button"
                    className="text-primary font-bold text-[10px] uppercase tracking-widest py-1.5 px-4 bg-surface-container-lowest rounded-full hover:bg-white transition-all shadow-sm"
                  >
                    Add Lead
                  </button>
                </div>
              </div>

              {/* Priority */}
              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-headline">Priority</label>
                <div className="relative">
                  <select className="w-full px-6 py-4 bg-surface-container-highest border-none rounded-full focus:ring-2 focus:ring-primary/20 text-primary font-bold appearance-none outline-none cursor-pointer">
                    <option>Low</option>
                    <option selected>Medium</option>
                    <option>High</option>
                    <option>Urgent</option>
                  </select>
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                    <Plus className="w-4 h-4 rotate-45" />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {/* Due Date */}
              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-headline">Due Date</label>
                <input 
                  className="w-full px-6 py-4 bg-surface-container-highest border-none rounded-full focus:ring-2 focus:ring-primary/20 text-primary font-bold outline-none" 
                  type="date"
                />
              </div>

              {/* Workstream */}
              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-headline">Workstream</label>
                <div className="flex gap-2">
                  <span className="px-5 py-3 bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold rounded-full cursor-pointer border border-on-tertiary-fixed/10 uppercase tracking-widest">Design</span>
                  <span className="px-5 py-3 bg-surface-container-highest text-on-surface-variant text-[10px] font-bold rounded-full cursor-pointer hover:bg-secondary-container transition-colors uppercase tracking-widest">Dev</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-headline">Description</label>
              <textarea 
                className="w-full px-6 py-4 bg-surface-container-highest border-none rounded-[1.5rem] focus:ring-2 focus:ring-primary/20 text-primary font-medium placeholder:text-on-surface-variant/30 outline-none transition-all resize-none" 
                placeholder="Provide context and key deliverables..." 
                rows={3}
              />
            </div>

            {/* Footer Actions */}
            <div className="pt-4 flex justify-between items-center">
              <button 
                type="button"
                className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2"
              >
                <Paperclip className="w-4 h-4" />
                Attach brief
              </button>
              <div className="flex gap-3">
                <button 
                  type="button"
                  onClick={onClose}
                  className="px-8 py-3 bg-surface-container-highest text-on-surface font-bold rounded-full text-xs uppercase tracking-widest hover:bg-surface-container-high transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-10 py-3 bg-primary text-on-primary font-bold rounded-full text-xs uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
                >
                  Save Task
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
  );
};

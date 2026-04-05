import React, { useState } from 'react';
import { 
  Edit3, 
  Calendar, 
  X, 
  UserPlus, 
  Check, 
  Rocket, 
  ChevronRight,
  Info,
  Plus
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { useNavigate } from 'react-router-dom';
import { openCreateTaskModal } from '../App';

export const NewProject = () => {
  const navigate = useNavigate();
  const [priority, setPriority] = useState('High');

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 max-w-4xl mx-auto w-full space-y-12"
    >
      {/* Header Section */}
      <header className="space-y-2">
        <h1 className="text-4xl font-headline font-extrabold text-primary tracking-tight leading-tight">
          Initialize New Project
        </h1>
        <p className="text-on-surface-variant max-w-xl font-body text-lg">
          Craft a new architectural milestone. Set your foundations, define the timeline, and assemble your elite collective.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Form Canvas */}
        <div className="md:col-span-8 space-y-8">
          {/* Section: Basic Information */}
          <section className="bg-surface-container-lowest rounded-xl p-8 shadow-sm border border-outline-variant/10">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-primary">
                <Edit3 className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-headline font-bold text-primary tracking-tight">Basic Information</h2>
            </div>

            <div className="space-y-8">
              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-headline">
                  Project Name
                </label>
                <input 
                  type="text" 
                  placeholder="e.g. Q4 Architectural Overhaul"
                  className="w-full bg-surface-container-low border-none rounded-xl px-4 py-4 focus:ring-2 focus:ring-primary/20 transition-all outline-none font-body text-on-surface placeholder:text-on-surface-variant/30"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-headline">
                    Category
                  </label>
                  <select className="w-full bg-surface-container-low border-none rounded-xl px-4 py-4 focus:ring-2 focus:ring-primary/20 transition-all outline-none font-body text-on-surface appearance-none">
                    <option>Strategy & Planning</option>
                    <option>Brand Identity</option>
                    <option>System Architecture</option>
                    <option>Internal Operations</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-headline">
                    Priority Level
                  </label>
                  <div className="flex gap-2 p-1 bg-surface-container-low rounded-xl">
                    {['Low', 'High', 'Urgent'].map((p) => (
                      <button 
                        key={p}
                        onClick={() => setPriority(p)}
                        className={cn(
                          "flex-1 py-2 rounded-lg text-xs font-bold transition-all",
                          priority === p 
                            ? "bg-primary text-on-primary shadow-md" 
                            : "text-on-surface-variant hover:bg-surface-container-high"
                        )}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-headline">
                  Vision & Description
                </label>
                <textarea 
                  rows={4}
                  placeholder="Articulate the core objectives and expected impact..."
                  className="w-full bg-surface-container-low border-none rounded-xl px-4 py-4 focus:ring-2 focus:ring-primary/20 transition-all outline-none font-body text-on-surface resize-none placeholder:text-on-surface-variant/30"
                ></textarea>
              </div>
            </div>
          </section>

          {/* Section: Timeline */}
          <section className="bg-surface-container-lowest rounded-xl p-8 shadow-sm border border-outline-variant/10">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-primary">
                <Calendar className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-headline font-bold text-primary tracking-tight">Timeline</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-headline">
                  Start Date
                </label>
                <input 
                  type="date" 
                  className="w-full bg-surface-container-low border-none rounded-xl px-4 py-4 focus:ring-2 focus:ring-primary/20 transition-all outline-none font-body text-on-surface"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-headline">
                  Expected Completion
                </label>
                <input 
                  type="date" 
                  className="w-full bg-surface-container-low border-none rounded-xl px-4 py-4 focus:ring-2 focus:ring-primary/20 transition-all outline-none font-body text-on-surface"
                />
              </div>
            </div>

            <div className="mt-8 p-6 bg-surface-container-low rounded-xl border border-outline-variant/10">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2">
                  <Info className="w-4 h-4 text-primary" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Estimated Duration</span>
                </div>
                <span className="text-sm font-bold text-primary">45 Business Days</span>
              </div>
              <div className="h-1.5 w-full bg-secondary-container rounded-full overflow-hidden">
                <div className="h-full bg-tertiary-container rounded-full w-1/3 transition-all duration-1000"></div>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar Section: Team & Actions */}
        <div className="md:col-span-4 space-y-8">
          {/* Team Selection */}
          <section className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10">
            <h3 className="text-lg font-headline font-bold text-primary mb-6 tracking-tight">Collective Team</h3>
            <div className="space-y-4 mb-6">
              {[
                { name: "David Chen", role: "Lead Architect", img: "https://picsum.photos/seed/david/100/100" },
                { name: "Sarah Jenkins", role: "Creative Lead", img: "https://picsum.photos/seed/sarah/100/100" }
              ].map((member, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-surface-container-lowest rounded-xl shadow-sm">
                  <div className="flex items-center gap-3">
                    <img src={member.img} alt={member.name} className="w-8 h-8 rounded-full object-cover" referrerPolicy="no-referrer" />
                    <div>
                      <p className="text-sm font-bold text-primary">{member.name}</p>
                      <p className="text-[10px] text-on-surface-variant font-bold uppercase opacity-60">{member.role}</p>
                    </div>
                  </div>
                  <button className="text-error/40 hover:text-error transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            <button className="w-full py-3 border-2 border-dashed border-outline-variant hover:border-primary hover:bg-surface-container-highest transition-all rounded-xl flex items-center justify-center gap-2 text-on-surface-variant hover:text-primary font-bold text-xs uppercase tracking-widest">
              <UserPlus className="w-4 h-4" />
              Add Team Member
            </button>
          </section>

          {/* Project Settings Card */}
          <section className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/10">
            <h3 className="text-[10px] font-bold text-primary mb-4 uppercase tracking-widest opacity-60">Visibility</h3>
            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="w-5 h-5 rounded border-2 border-primary bg-primary flex items-center justify-center text-on-primary">
                  <Check className="w-3 h-3" />
                </div>
                <span className="text-sm font-bold text-primary">Private Workspace</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="w-5 h-5 rounded border-2 border-outline-variant flex items-center justify-center group-hover:border-primary transition-colors"></div>
                <span className="text-sm font-bold text-on-surface-variant">Client Access Enabled</span>
              </label>
            </div>
          </section>

          {/* Final Actions */}
          <div className="pt-4 space-y-3">
            <button 
              onClick={() => navigate('/projects')}
              className="w-full py-4 bg-primary text-on-primary rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-[0.98] active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <span>Create Project</span>
              <Rocket className="w-4 h-4" />
            </button>
            <button 
              onClick={openCreateTaskModal}
              className="w-full py-4 bg-surface-container-low text-primary rounded-full font-bold border border-outline-variant/10 hover:bg-surface-container-high transition-all flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Create Task</span>
            </button>
            <button 
              onClick={() => navigate('/projects')}
              className="w-full py-4 text-on-surface-variant font-bold text-xs uppercase tracking-widest hover:text-primary transition-colors flex items-center justify-center"
            >
              Cancel and Discard
            </button>
          </div>
        </div>
      </div>

      {/* Footer Summary */}
      <footer className="mt-16 pt-8 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-4 text-on-surface-variant text-[10px] font-bold uppercase tracking-widest opacity-60">
        <p>© 2026 Executive Atelier. Architectural Project Management.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-primary transition-colors">Documentation</a>
          <a href="#" className="hover:text-primary transition-colors">Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Support</a>
        </div>
      </footer>
    </motion.div>
  );
};

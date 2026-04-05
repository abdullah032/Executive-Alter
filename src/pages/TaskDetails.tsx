import { 
  ChevronRight, 
  Edit3, 
  CheckCircle2, 
  Plus, 
  Send, 
  UserCircle2, 
  AlertTriangle, 
  Download, 
  FileText, 
  Image as ImageIcon,
  MoreHorizontal,
  Check
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

export const TaskDetails = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 max-w-7xl mx-auto w-full space-y-8"
    >
      {/* Breadcrumbs & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-label text-on-surface-variant">
            <span>Projects</span>
            <ChevronRight className="w-3 h-3" />
            <span>Design System</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-primary font-semibold">Component Audit</span>
          </div>
          <h1 className="text-3xl font-extrabold font-headline text-primary tracking-tight leading-tight">
            Review Typography Scale for Executive Atelier
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-6 py-2 rounded-full bg-surface-container-highest text-on-surface text-sm font-semibold hover:bg-surface-container-high transition-colors flex items-center gap-2">
            <Edit3 className="w-4 h-4" />
            Edit Task
          </button>
          <button className="px-6 py-2 rounded-full bg-primary text-on-primary text-sm font-semibold flex items-center gap-2 shadow-sm hover:opacity-90 transition-opacity">
            <CheckCircle2 className="w-4 h-4" />
            Mark Complete
          </button>
        </div>
      </div>

      {/* Bento Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Primary Details (2/3 width) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Description Block */}
          <section className="bg-surface-container-lowest p-8 rounded-xl shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wider text-on-surface-variant mb-4 font-headline">Description</h2>
            <div className="text-on-surface leading-relaxed font-body">
              <p className="mb-4">
                The current typography scale in the dashboard needs a thorough review to ensure it aligns with the "Executive Atelier" aesthetic. We need to evaluate the legibility of the Inter font for high-density data and the editorial impact of Manrope in display headings.
              </p>
              <p>
                Key focus areas include the contrast ratios for <span className="text-primary font-semibold">on-surface-variant</span> tokens and ensuring that the hierarchy doesn't feel cluttered when multiple card layers are nested.
              </p>
            </div>
          </section>

          {/* Checklist Block */}
          <section className="bg-surface-container-lowest p-8 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-on-surface-variant font-headline">Subtasks & Checklist</h2>
              <span className="text-xs font-label bg-secondary-container text-on-secondary-container px-2 py-1 rounded-md font-bold">3 of 5 Complete</span>
            </div>
            
            {/* Progress Bar Component */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-medium text-on-surface-variant">Overall Progress</span>
                <span className="text-xs font-bold text-primary">60%</span>
              </div>
              <div className="h-1.5 w-full bg-secondary-container rounded-full overflow-hidden">
                <div className="h-full bg-tertiary-container rounded-full transition-all duration-1000" style={{ width: '60%' }}></div>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { label: "Audit all font weights in Tailwind config", done: true },
                { label: "Test Manrope readability at 12px for micro-labels", done: true },
                { label: "Verify contrast for dark mode tokens", done: true },
                { label: "Generate sample editorial layouts for hero sections", done: false },
                { label: "Document final decisions in Figma design system", done: false },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 group cursor-pointer">
                  <div className={cn(
                    "w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors",
                    item.done ? "bg-primary border-primary text-white" : "border-outline-variant group-hover:border-primary"
                  )}>
                    {item.done && <Check className="w-4 h-4" />}
                  </div>
                  <span className={cn(
                    "text-on-surface font-body transition-all",
                    item.done && "line-through opacity-50"
                  )}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
            
            <button className="mt-8 flex items-center gap-2 text-primary font-bold text-sm hover:translate-x-1 transition-transform">
              <Plus className="w-5 h-5" />
              Add Subtask
            </button>
          </section>

          {/* Discussion Block */}
          <section className="bg-surface-container-lowest p-8 rounded-xl shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wider text-on-surface-variant mb-6 font-headline">Discussion</h2>
            <div className="space-y-6">
              {/* Comment 1 */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden shrink-0">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWRWEgB3qzhdEynOqekOTINYukVEPd7YmLi3O7SxYNmUgrdW2PHVev-dWadhVbjJB9QI474WEJwoLl9XY0evDenACO2u2dV1NpETsQ57jGayPrKT5NpdZ-X27AFQv8eWpYDNUpJSwO6WOR4lzD-B9wG4xP5Of3DvoMGtKo0uBrER2jlhPryNMY2urvcy8JX-JKLh9oAYDj4xeS5w6e6Tm5CcrtJpbpIoSXxxoQFFkUHSPc_C8kshyL0uL7PQoyb_mLlWDm6RuBU7Q" 
                    alt="Sarah Chen" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-primary font-headline">Sarah Chen</span>
                    <span className="text-[10px] text-on-surface-variant font-bold opacity-60">2 HOURS AGO</span>
                  </div>
                  <div className="bg-surface-container-low p-4 rounded-xl rounded-tl-none text-sm text-on-surface font-body leading-relaxed">
                    I think we should stick to Inter for anything under 14px. Manrope loses its geometric clarity when it gets too small on standard DPI screens.
                  </div>
                </div>
              </div>
              {/* Comment 2 */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden shrink-0">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVvEMWgGAVP20BrpvcK_w0PbG8Ba38FLykEvcIi7oip9Oz599PphASzpQIv0eqQWXqwbxGO3axKxdEkjQnMEUxHnsU4D7OjRylKalaV5Ko_LxnaDzkYDbljZWffKoDmecmZjAiSAsxHsAnjPkRfVV6LGH8n2mYkPfS1QqBT66VBsI_W3geWOtuNCj4ijVZfRLnUnMv9KELaeBQ_DE7S_yRf1VtvclL2V7KeBNajKOBZ1hctmIssD_IdV0-hg5Yw53wnVR4uIe9HUI" 
                    alt="Marcus Wright" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-primary font-headline">Marcus Wright</span>
                    <span className="text-[10px] text-on-surface-variant font-bold opacity-60">45 MIN AGO</span>
                  </div>
                  <div className="bg-surface-container-low p-4 rounded-xl rounded-tl-none text-sm text-on-surface font-body leading-relaxed">
                    Agreed. I've updated the Figma file to reflect the Inter-only engine for body text. Let's look at the display scales next.
                  </div>
                </div>
              </div>
            </div>
            {/* Comment Input */}
            <div className="mt-8 flex gap-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0">
                <UserCircle2 className="w-6 h-6" />
              </div>
              <div className="relative w-full">
                <textarea 
                  className="w-full bg-surface-container-highest border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 resize-none placeholder:text-on-surface-variant/50" 
                  placeholder="Write a comment..." 
                  rows={2}
                ></textarea>
                <button className="absolute bottom-3 right-3 text-primary hover:scale-110 transition-transform">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Meta & Info (1/3 width) */}
        <div className="space-y-6">
          {/* Metadata Card */}
          <div className="bg-surface-container-low p-6 rounded-xl space-y-6 shadow-sm">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-headline block mb-3">Status</label>
              <div className="flex items-center justify-between p-3 bg-surface-container-lowest rounded-lg border-l-4 border-tertiary-container">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-tertiary-container"></div>
                  <span className="text-sm font-bold text-primary">In Progress</span>
                </div>
                <MoreHorizontal className="w-4 h-4 text-on-surface-variant cursor-pointer" />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-headline block mb-3">Priority</label>
              <div className="flex items-center gap-2 px-3 py-2 bg-error-container text-error rounded-lg w-fit">
                <AlertTriangle className="w-4 h-4" />
                <span className="text-xs font-bold">Urgent</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-outline-variant/10">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-headline block mb-1">Due Date</label>
                <div className="text-sm font-bold text-primary">Oct 24, 2023</div>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-headline block mb-1">Est. Time</label>
                <div className="text-sm font-bold text-primary">4.5 Hours</div>
              </div>
            </div>
          </div>

          {/* Assignees Card */}
          <div className="bg-surface-container-low p-6 rounded-xl shadow-sm">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-headline mb-4">Assignees</h3>
            <div className="space-y-4">
              {[
                { name: "Sarah Chen", role: "Lead Designer", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzjACbfWrekXUNMBJZNUg7lnWcxyg7X4DlWG1vf-ldcIdHJ1Dmpz5EFRSwjpmQ6roa3VhJs-TXh4cxcL5GdvA78FF8YMlLrZq_elwtzlTIue66yfKWkuSt5tpoZlCPG2mKAENEVANx_JsOG6UwG-QAJhCT46mguRl5jyeaM4LULBQWkfAI-Dj1eunFRawe10CpIVuXR0gTM_54kXW2CFxSVshGI-4TDim2SXLtk6lB5NBKGSxd1OAQ6i_AN8OD0pHKRrTpf4cWdeA" },
                { name: "David Miller", role: "Dev Ops", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqT79yiu_fYOgX1BWryhVRmmlkQcWbE3l5fiSiA5Y9_g67-C_s3LI2dlwuk740gM-5kZUg52RBTRTzzBVRUbEkTarPAI3OZRuHxJgObB_dOy2YRnfA3CFPjzCKke4fVujt72NMZ0w_YaIWzPOWp5VD11zqiDuCgEcdVMMiyDkZIepp9oEuRyYQ6kCpa0-XbeP4O_XTPOFQtg02McdXUEV-zexjUecuCjhp6bgUcJxTC48aWcDynrTQxM45L6o__vvVYg5gVYtrUDA" }
              ].map((user, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={user.img} alt={user.name} className="w-8 h-8 rounded-full object-cover" referrerPolicy="no-referrer" />
                    <span className="text-sm font-bold text-primary">{user.name}</span>
                  </div>
                  <span className="text-[10px] font-bold text-on-surface-variant opacity-60">{user.role}</span>
                </div>
              ))}
              <button className="w-full mt-2 py-2 border border-dashed border-outline-variant rounded-lg text-xs font-bold text-on-surface-variant hover:bg-surface-container-highest transition-colors">
                + Add Assignee
              </button>
            </div>
          </div>

          {/* Tags & Labels */}
          <div className="bg-surface-container-low p-6 rounded-xl shadow-sm">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-headline mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-primary/5 text-primary text-[10px] font-bold rounded-full uppercase tracking-wider">Design System</span>
              <span className="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold rounded-full uppercase tracking-wider">Typography</span>
              <span className="px-3 py-1 bg-surface-container-highest text-on-surface-variant text-[10px] font-bold rounded-full uppercase tracking-wider">Audit</span>
            </div>
          </div>

          {/* Assets/Attachments */}
          <div className="bg-surface-container-low p-6 rounded-xl shadow-sm">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-headline mb-4">Attachments</h3>
            <div className="space-y-2">
              {[
                { name: "Type_Spec_v2.pdf", size: "2.4 MB", date: "Oct 12", icon: FileText, color: "text-blue-600", bg: "bg-blue-50" },
                { name: "moodboard_final.png", size: "15.8 MB", date: "Oct 15", icon: ImageIcon, color: "text-teal-600", bg: "bg-teal-50" }
              ].map((file, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-surface-container-lowest rounded-lg hover:bg-surface-bright transition-colors cursor-pointer group border border-transparent hover:border-outline-variant/10">
                  <div className={cn("w-8 h-8 rounded flex items-center justify-center", file.bg, file.color)}>
                    <file.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <div className="text-[11px] font-bold text-primary truncate">{file.name}</div>
                    <div className="text-[9px] text-on-surface-variant font-medium">{file.size} • {file.date}</div>
                  </div>
                  <Download className="w-4 h-4 text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

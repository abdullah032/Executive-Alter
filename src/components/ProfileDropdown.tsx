import React from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Briefcase, 
  Bell, 
  ShieldCheck, 
  LogOut 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ProfileDropdownProps {
  onClose: () => void;
}

export const ProfileDropdown = ({ onClose }: ProfileDropdownProps) => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: User, label: 'My Profile', onClick: () => { navigate('/settings'); onClose(); } },
    { icon: Briefcase, label: 'Workspace Settings', onClick: () => { navigate('/settings'); onClose(); } },
    { icon: Bell, label: 'Notification Preferences', onClick: () => { navigate('/settings'); onClose(); } },
    { icon: ShieldCheck, label: 'Security Settings', onClick: () => { navigate('/settings'); onClose(); } },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      className="absolute right-0 mt-3 w-80 bg-surface-container-lowest/95 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-outline-variant/20 z-50 origin-top-right"
    >
      {/* User Header */}
      <div className="p-6 bg-surface-container-low/50 border-b border-outline-variant/10">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl overflow-hidden ring-2 ring-primary/10 shadow-lg">
            <img 
              alt="Alexander Sterling Avatar" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvthGLz9y-sUEV6M_432xmwJyYbUe6aFa9gJLvzMy1OTtl6d3eir5jdmSca4Z3TAQ07yFgQrm_Te20YQcA3VP8uwe4jNwzvqVCaA2Bot5t3H-YuBdl4LvH6qsAjCD1Cov5yFmB5kiYA-EVpEBxdkeGvkClYYFB8fWWbFRtFAT0bYwYUIKD0b9T9bP-c0m5i4A9FXyzyCE7_eNQamZT4A0Zw1DIVmMfjZCsRrGCbexOiqhzWx2NeyaGgZusZG9WkUrTtIIRSWa3TLA"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-headline font-bold text-primary text-lg tracking-tight">Alexander Sterling</span>
            <span className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest">Chief Executive</span>
          </div>
        </div>
      </div>

      {/* Action Links */}
      <div className="p-2">
        {menuItems.map((item, index) => (
          <button
            key={index}
            onClick={item.onClick}
            className="w-full flex items-center gap-3 px-4 py-3 text-on-surface hover:bg-surface-container-high transition-all rounded-xl group text-left"
          >
            <div className="w-8 h-8 rounded-lg bg-surface-container-highest flex items-center justify-center text-on-surface-variant group-hover:bg-primary group-hover:text-on-primary transition-colors">
              <item.icon className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Footer Action */}
      <div className="mt-2 border-t border-outline-variant/10 p-2 bg-surface-container-low/20">
        <button 
          onClick={() => { navigate('/login'); onClose(); }}
          className="w-full flex items-center gap-3 px-4 py-3 text-error hover:bg-error/5 transition-all rounded-xl group text-left"
        >
          <div className="w-8 h-8 rounded-lg bg-error/10 flex items-center justify-center text-error group-hover:bg-error group-hover:text-white transition-colors">
            <LogOut className="w-4 h-4" />
          </div>
          <span className="text-sm font-bold uppercase tracking-widest">Sign Out</span>
        </button>
      </div>
    </motion.div>
  );
};

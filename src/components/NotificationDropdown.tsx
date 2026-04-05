import React from 'react';
import { motion } from 'motion/react';
import { ClipboardList, MessageSquare, Star, RefreshCw } from 'lucide-react';

interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  isNew: boolean;
}

const notifications: Notification[] = [
  {
    id: '1',
    title: 'New task assigned',
    description: 'Review the Q4 budget proposal by EOD.',
    time: '2 mins ago',
    icon: <ClipboardList className="w-5 h-5" />,
    iconBg: 'bg-secondary-container',
    iconColor: 'text-primary',
    isNew: true,
  },
  {
    id: '2',
    title: 'Mentioned in a comment',
    description: 'Sarah noted you in "Architectural Brief".',
    time: '15 mins ago',
    icon: <MessageSquare className="w-5 h-5" />,
    iconBg: 'bg-tertiary-fixed-dim/30',
    iconColor: 'text-tertiary',
    isNew: true,
  },
  {
    id: '3',
    title: 'Project milestone reached',
    description: 'Phase 1 of "The Atelier" is now complete.',
    time: '1 hour ago',
    icon: <Star className="w-5 h-5 fill-current" />,
    iconBg: 'bg-primary-fixed/50',
    iconColor: 'text-primary',
    isNew: true,
  },
  {
    id: '4',
    title: 'System update',
    description: 'V2.4 performance optimizations deployed.',
    time: '3 hours ago',
    icon: <RefreshCw className="w-5 h-5" />,
    iconBg: 'bg-surface-container-highest',
    iconColor: 'text-secondary',
    isNew: true,
  },
];

interface NotificationDropdownProps {
  onClose: () => void;
}

export const NotificationDropdown: React.FC<NotificationDropdownProps> = ({ onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="absolute top-14 right-0 w-[380px] bg-surface-container-lowest/95 backdrop-blur-xl border border-outline-variant/15 rounded-2xl shadow-2xl z-[60] overflow-hidden"
    >
      <div className="px-6 py-4 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-low/30">
        <h3 className="text-on-surface font-bold text-xs tracking-widest uppercase">Notifications</h3>
        <span className="text-[10px] font-bold bg-primary text-on-primary px-2 py-0.5 rounded-full">4 NEW</span>
      </div>

      <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className="flex gap-4 p-5 hover:bg-surface-container-high transition-colors cursor-pointer group border-b border-outline-variant/10 last:border-0"
          >
            <div className={`w-10 h-10 rounded-full ${notification.iconBg} flex items-center justify-center shrink-0 ${notification.iconColor}`}>
              {notification.icon}
            </div>
            <div className="flex flex-col gap-1 flex-1">
              <div className="flex justify-between items-start">
                <p className="text-sm font-semibold text-on-surface leading-tight group-hover:text-primary transition-colors">
                  {notification.title}
                </p>
                {notification.isNew && (
                  <span className="w-2 h-2 bg-tertiary-container rounded-full mt-1.5"></span>
                )}
              </div>
              <p className="text-xs text-on-surface-variant line-clamp-1">
                {notification.description}
              </p>
              <span className="text-[10px] text-outline/60 font-medium">
                {notification.time}
              </span>
            </div>
          </div>
        ))}
      </div>

      <button 
        onClick={onClose}
        className="block w-full py-4 text-center text-xs font-bold text-primary hover:bg-surface-container-high transition-all border-t border-outline-variant/10"
      >
        See All Notifications
      </button>
    </motion.div>
  );
};

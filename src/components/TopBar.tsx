import React from 'react';
import { Search, Bell, Settings as SettingsIcon, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { NotificationDropdown } from './NotificationDropdown';
import { ProfileDropdown } from './ProfileDropdown';
import { AnimatePresence } from 'motion/react';

export const TopBar = () => {
  const navigate = useNavigate();
  const [isNotificationsOpen, setIsNotificationsOpen] = React.useState(false);
  const [isProfileOpen, setIsProfileOpen] = React.useState(false);

  return (
    <header className="w-full h-16 sticky top-0 z-40 glass-effect flex justify-between items-center px-8 border-b border-outline-variant/10">
      <div className="flex items-center space-x-4">
        <h1 className="text-lg font-bold text-primary font-headline tracking-tight">Executive Atelier</h1>
        <div className="hidden md:flex items-center bg-surface-container-highest px-4 py-2 rounded-full w-96 transition-all focus-within:ring-2 focus-within:ring-primary/20">
          <Search className="text-on-surface-variant w-4 h-4 mr-2" />
          <input 
            type="text" 
            placeholder="Search tasks, projects, or team..." 
            className="bg-transparent border-none focus:ring-0 text-sm w-full font-body placeholder:text-on-surface-variant/50"
          />
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <div className="relative">
          <button 
            onClick={() => {
              setIsNotificationsOpen(!isNotificationsOpen);
              setIsProfileOpen(false);
            }}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all relative ${
              isNotificationsOpen ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            <Bell className="w-5 h-5" />
            {!isNotificationsOpen && (
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
            )}
          </button>

          <AnimatePresence>
            {isNotificationsOpen && (
              <NotificationDropdown onClose={() => setIsNotificationsOpen(false)} />
            )}
          </AnimatePresence>
        </div>

        <button 
          onClick={() => navigate('/settings')}
          className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors"
        >
          <SettingsIcon className="w-5 h-5" />
        </button>

        <div className="relative">
          <button 
            onClick={() => {
              setIsProfileOpen(!isProfileOpen);
              setIsNotificationsOpen(false);
            }}
            className={`w-10 h-10 rounded-full p-0.5 transition-all overflow-hidden ring-2 ${
              isProfileOpen ? 'ring-primary' : 'ring-secondary-container hover:ring-primary/50'
            }`}
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFnm0VSiWqNCPzVmYcZgCrBehH-vBmZId8l0G1VMglVusE3mk-Ogs8N_I-ZfQHIohvz2f9_KQKt7Y50pxhcyErV7F4QwHjPUyR9Jbv6sMMTgHTmOfjV1Nl6ZUVxgHnV3CQWaqfovUDx5nZEYWM_HHWCY2tFudAjhuUS8fvlh61j4hu3JXZeomxif4LdvfoCTVGe9BAorUKUPVdbhLFT-h__a98sP-TEyrQFmGWOs3LaGNKZMldsqAG5A5wJetV3X1zEllVw-HwzDc" 
              alt="User profile" 
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
          </button>

          <AnimatePresence>
            {isProfileOpen && (
              <ProfileDropdown onClose={() => setIsProfileOpen(false)} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

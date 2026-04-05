import React, { useState } from 'react';
import { 
  User, 
  Building2, 
  Bell, 
  Shield, 
  HelpCircle, 
  LogOut, 
  Edit3, 
  Verified, 
  History, 
  ChevronDown, 
  CheckCircle2, 
  Rocket,
  Info,
  Upload,
  Users,
  ShieldCheck,
  Plus,
  Mail,
  Laptop,
  Smartphone,
  Moon,
  Lock,
  Monitor,
  MapPin,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

const SettingsNavItem = ({ icon: Icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`relative flex items-center gap-3 py-3 px-8 w-full transition-all duration-200 group ${
      active 
        ? "text-primary font-semibold before:absolute before:left-0 before:w-1 before:h-6 before:bg-primary before:rounded-r-full bg-surface-container-high/30" 
        : "text-on-surface-variant hover:text-primary"
    }`}
  >
    <Icon className={`w-5 h-5 ${active ? "text-primary" : "text-on-surface-variant group-hover:text-primary"}`} />
    <span className="text-sm tracking-tight">{label}</span>
  </button>
);

const ProfileContent = () => (
  <section className="w-full px-12 py-12">
    {/* Header Section */}
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-12"
    >
      <h2 className="text-4xl font-extrabold tracking-tight text-primary font-headline mb-2">Profile Settings</h2>
      <p className="text-on-surface-variant max-w-2xl leading-relaxed font-medium">
        Customize your public presence and regional preferences within the atelier. These details help team members identify you across projects.
      </p>
    </motion.div>

    {/* Bento Layout Content */}
    <div className="grid grid-cols-12 gap-8">
      {/* Left Column: Identity & Avatar */}
      <div className="col-span-12 lg:col-span-5 space-y-8">
        {/* Avatar Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/10 flex flex-col items-center text-center shadow-sm"
        >
          <div className="relative group cursor-pointer mb-6">
            <div className="h-32 w-32 rounded-full overflow-hidden ring-4 ring-secondary-container shadow-inner">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOe28wKFDDGGfWM8C30LwKsvQ9pCz-D0uUiUebFjUdD-2nYtW29x9z3_nGno12CduvIn3sGLRebF6oTSs2ikri-QIQEafbOz4thW6hx_8ei3okhiwYSRy-huj2-tMHwJ5tTK1vKB4HySHqLruY98e6ncLXZfERl78TtoRxtZROoNYqYgrJG1m8gpaBTeqdbqVd8s8fBIEm29VqKHPD9MhKQmJX4S5LxTPdQoHO_tayGdcQk_-_NljxaCOZML8V77pfXzcp0CRFy_0" 
                alt="Profile Avatar" 
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute inset-0 bg-primary/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Edit3 className="text-white w-8 h-8" />
            </div>
          </div>
          <h3 className="text-lg font-bold text-primary font-headline mb-1">Marcus Thorne</h3>
          <p className="text-sm text-on-surface-variant font-medium mb-6">Chief Creative Officer</p>
          <button className="bg-surface-container-highest text-on-surface px-6 py-2 rounded-full text-xs font-bold hover:bg-surface-container-high transition-colors shadow-sm">
            Change Photo
          </button>
        </motion.div>

        {/* Meta Info Card */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-surface-container-low p-8 rounded-2xl space-y-4 border border-outline-variant/5"
        >
          <div className="flex items-center gap-3">
            <Verified className="text-primary w-5 h-5" />
            <span className="text-sm font-bold text-primary tracking-tight">Identity Verified</span>
          </div>
          <div className="flex items-center gap-3">
            <History className="text-primary w-5 h-5" />
            <span className="text-sm font-bold text-primary tracking-tight">Member since January 2023</span>
          </div>
        </motion.div>
      </div>

      {/* Right Column: Form Fields */}
      <div className="col-span-12 lg:col-span-7 space-y-8">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/10 shadow-sm"
        >
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Full Name</label>
                <input 
                  className="bg-surface-container-highest border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                  type="text" 
                  defaultValue="Marcus Thorne"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Email Address</label>
                <input 
                  className="bg-surface-container-highest border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                  type="email" 
                  defaultValue="m.thorne@executiveatelier.com"
                />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Professional Title</label>
              <input 
                className="bg-surface-container-highest border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                type="text" 
                defaultValue="Chief Creative Officer"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Language</label>
                <div className="relative group">
                  <select className="w-full appearance-none bg-surface-container-highest border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer transition-all">
                    <option>English (United Kingdom)</option>
                    <option>French (France)</option>
                    <option>German (Germany)</option>
                    <option>Japanese (Japan)</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant/50 w-4 h-4" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Timezone</label>
                <div className="relative group">
                  <select className="w-full appearance-none bg-surface-container-highest border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer transition-all">
                    <option>(GMT+00:00) London</option>
                    <option>(GMT-05:00) New York</option>
                    <option>(GMT+09:00) Tokyo</option>
                    <option>(GMT+01:00) Paris</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant/50 w-4 h-4" />
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-outline-variant/10 flex items-center justify-between">
              <div className="flex items-center gap-2 text-tertiary-container">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-xs font-bold tracking-tight">All changes are auto-drafted</span>
              </div>
              <button 
                className="bg-atelier-gradient text-on-primary px-10 py-4 rounded-full font-bold text-sm shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all" 
                type="submit"
              >
                Save Changes
              </button>
            </div>
          </form>
        </motion.div>

        {/* Subtle Momentum Prompt */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-tertiary-fixed text-on-tertiary-fixed p-6 rounded-2xl flex items-center justify-between shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="bg-on-tertiary-fixed/10 p-3 rounded-full">
              <Rocket className="w-6 h-6 fill-current" />
            </div>
            <div>
              <h4 className="font-bold text-sm font-headline">Boost your visibility</h4>
              <p className="text-xs opacity-80 font-medium">Completing your workspace profile increases collaboration by 40%.</p>
            </div>
          </div>
          <button className="hover:translate-x-1 transition-transform">
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </div>
  </section>
);

const WorkspaceContent = () => (
  <section className="w-full px-12 py-12">
    <motion.header 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-12"
    >
      <h1 className="text-4xl font-headline font-extrabold tracking-tight text-primary mb-2">Workspace Settings</h1>
      <p className="text-on-surface-variant max-w-2xl leading-relaxed font-medium">Configure your organization's environment, manage team access, and review subscription details.</p>
    </motion.header>

    <div className="grid grid-cols-12 gap-8">
      {/* General Settings Section */}
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
        {/* Core Details Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-surface-container-lowest rounded-2xl p-8 border border-outline-variant/10 shadow-sm transition-colors hover:bg-surface-container-high/30"
        >
          <h3 className="text-lg font-bold text-primary font-headline mb-6 flex items-center gap-2">
            <Info className="text-primary w-5 h-5" />
            General Details
          </h3>
          <div className="space-y-8">
            {/* Logo Upload */}
            <div className="flex items-center gap-6">
              <div className="relative group">
                <div className="w-24 h-24 rounded-xl bg-surface-container-high flex items-center justify-center overflow-hidden border-2 border-dashed border-outline-variant/50">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmJAQXeBCR-IO4J85Z3sB6SDbxhYaaAVrJ8mzd56dTNA3vYSrQK4EDCCqqsxrSFYPN7Q71vfh7vkTQE7Qt-PP_KB8UzFwlSc9xg0ACG2YoQIc8qpnLQS9FjkBqDupR3LxREvTGrQ_6D4D4F4tpe44h_pAHE3oyXBf1WTjpF57xPfh53panA7R0fnnmg2bKGPpPXSzTPPPytCwCzvSjXyOvSfzQhWRhVxGnpDvpTmRQkJ_q36_DOL-hC0wMcE_-9rBbUVtQ1h3Klf0"
                    alt="Workspace Logo"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer">
                    <Upload className="text-white w-6 h-6" />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-on-surface-variant mb-1 uppercase tracking-widest">Workspace Logo</label>
                <p className="text-xs text-on-surface-variant mb-3 font-medium">PNG or JPEG, max 2MB. Recommended 512x512px.</p>
                <button className="text-xs font-bold text-primary-container bg-secondary-fixed px-4 py-2 rounded-full hover:bg-secondary-container transition-colors">Change Logo</button>
              </div>
            </div>
            {/* Workspace Name */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Workspace Name</label>
              <input 
                className="w-full bg-surface-container-highest border-none rounded-xl p-4 text-sm font-medium text-on-surface focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
                type="text" 
                defaultValue="Executive Atelier HQ"
              />
            </div>
            {/* Workspace URL */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Workspace URL</label>
              <div className="flex items-center">
                <div className="bg-surface-container-high px-4 py-4 rounded-l-xl text-on-surface-variant text-sm font-bold border-r border-outline-variant/20">
                  atelier.com/
                </div>
                <input 
                  className="flex-1 bg-surface-container-highest border-none rounded-r-xl p-4 text-sm font-medium text-on-surface focus:ring-2 focus:ring-primary/20 outline-none" 
                  type="text" 
                  defaultValue="executive-atelier-hq"
                />
              </div>
              <p className="mt-2 text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-wider">Changing your URL may break existing invite links.</p>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-outline-variant/10 flex justify-end">
            <button className="bg-primary text-on-primary rounded-full px-8 py-3 font-bold text-sm hover:opacity-95 transition-all shadow-lg shadow-primary/10">Save Changes</button>
          </div>
        </motion.div>

        {/* Team Management Summary */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-surface-container-lowest rounded-2xl p-8 border border-outline-variant/10 shadow-sm"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-primary font-headline flex items-center gap-2">
              <Users className="text-primary w-5 h-5" />
              Team Management
            </h3>
            <button className="text-primary font-bold text-xs hover:underline">Manage All</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/10">
              <span className="text-3xl font-black text-primary block mb-1">12</span>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Active Members</span>
            </div>
            <div className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/10">
              <span className="text-3xl font-black text-primary block mb-1">04</span>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Open Invites</span>
            </div>
            <div className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/10">
              <span className="text-3xl font-black text-primary block mb-1">Unlimited</span>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Guest Capacity</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Sidebar Content Sections */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
        {/* Plan & Billing Card */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-primary text-white rounded-2xl p-8 relative overflow-hidden shadow-xl"
        >
          {/* Subtle Texture Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-container opacity-50"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-8">
              <span className="bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Premium Tier</span>
              <ShieldCheck className="opacity-60 w-5 h-5" />
            </div>
            <h4 className="text-2xl font-headline font-bold mb-2">Professional Plan</h4>
            <p className="text-on-primary-container text-xs mb-8 leading-relaxed font-medium">Full access to advanced analytics, priority support, and unlimited automation workflows.</p>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center text-xs font-medium">
                <span className="opacity-80">Next invoice</span>
                <span className="font-bold">Oct 24, 2023</span>
              </div>
              <div className="flex justify-between items-center text-xs font-medium">
                <span className="opacity-80">Monthly rate</span>
                <span className="font-bold">$49.00</span>
              </div>
            </div>
            <button className="w-full bg-white text-primary rounded-full py-3 font-bold hover:bg-surface-bright transition-colors text-sm shadow-lg">Upgrade Plan</button>
            <button className="w-full mt-4 text-white/70 hover:text-white transition-colors py-2 text-[10px] font-bold uppercase tracking-widest">Download Last Invoice</button>
          </div>
        </motion.div>

        {/* Quick Insights / Help Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/10 shadow-sm"
        >
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-6">Workspace Health</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-on-surface">Storage Used</span>
                <span className="text-xs font-bold text-on-surface-variant">74%</span>
              </div>
              <div className="h-1.5 w-full bg-outline-variant/20 rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '74%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-on-surface">Automations Running</span>
                <span className="text-xs font-bold text-on-surface-variant">18/25</span>
              </div>
              <div className="h-1.5 w-full bg-outline-variant/20 rounded-full overflow-hidden">
                <div className="h-full bg-tertiary-container rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>
            <div className="pt-4 border-t border-outline-variant/10">
              <p className="text-[10px] leading-relaxed text-on-surface-variant italic font-medium">"Architecture is the learned game, correct and magnificent, of forms assembled in the light." — Your workspace is looking organized.</p>
            </div>
          </div>
        </motion.div>

        {/* Danger Zone */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-8 border border-error/20 rounded-2xl bg-error-container/5"
        >
          <h4 className="text-[10px] font-bold text-error mb-2 uppercase tracking-widest">Danger Zone</h4>
          <p className="text-xs text-on-surface-variant mb-4 font-medium leading-relaxed">Deleting this workspace will permanently erase all projects, tasks, and historical data. This action is irreversible.</p>
          <button className="text-error text-[10px] font-bold border border-error/30 rounded-full px-6 py-2 hover:bg-error hover:text-white transition-all uppercase tracking-widest">Delete Workspace</button>
        </motion.div>
      </div>
    </div>
  </section>
);

const NotificationsContent = () => (
  <section className="w-full px-12 py-12">
    <motion.header 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-12"
    >
      <h2 className="font-headline text-4xl font-extrabold tracking-tight text-primary mb-2">Notification Preferences</h2>
      <p className="text-on-surface-variant font-medium max-w-2xl leading-relaxed">Customize how and when you receive updates from your Executive Atelier workspace.</p>
    </motion.header>

    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
      {/* Email Notifications Section */}
      <div className="md:col-span-8 space-y-8">
        <motion.section 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-surface-container-lowest rounded-2xl p-8 border border-outline-variant/15 shadow-sm"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center">
              <Mail className="text-primary w-6 h-6" />
            </div>
            <div>
              <h3 className="font-headline text-lg font-bold text-primary">Email Notifications</h3>
              <p className="text-sm text-on-surface-variant font-medium">Stay updated via your primary inbox</p>
            </div>
          </div>
          
          <div className="space-y-6">
            {[
              { title: 'Daily Digest', desc: 'A summary of your agenda and overdue tasks sent every morning', checked: true },
              { title: 'Task Updates', desc: 'Instant notifications when a task is assigned, completed, or commented on', checked: true },
              { title: 'Mentions', desc: 'Get notified when someone @mentions you in a discussion', checked: true }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between group">
                <div className="flex-1 pr-4">
                  <h4 className="font-bold text-on-surface text-sm">{item.title}</h4>
                  <p className="text-xs text-on-surface-variant font-medium">{item.desc}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked={item.checked} />
                  <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Push Notifications Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-surface-container-lowest rounded-2xl p-8 border border-outline-variant/15 shadow-sm"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-full bg-tertiary-container flex items-center justify-center">
              <Rocket className="text-tertiary-fixed w-6 h-6" />
            </div>
            <div>
              <h3 className="font-headline text-lg font-bold text-primary">Push Notifications</h3>
              <p className="text-sm text-on-surface-variant font-medium">Real-time alerts delivered to your device</p>
            </div>
          </div>

          <div className="space-y-6">
            {[
              { title: 'Browser Notifications', desc: 'Native system alerts on your desktop', icon: Laptop, checked: true },
              { title: 'Mobile Notifications', desc: 'Push alerts for iOS and Android app', icon: Smartphone, checked: false }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <item.icon className="text-on-surface-variant w-5 h-5" />
                  <div>
                    <h4 className="font-bold text-on-surface text-sm">{item.title}</h4>
                    <p className="text-xs text-on-surface-variant font-medium">{item.desc}</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked={item.checked} />
                  <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-tertiary-container"></div>
                </label>
              </div>
            ))}
          </div>
        </motion.section>
      </div>

      {/* Frequency settings (Side Section) */}
      <div className="md:col-span-4 space-y-8">
        <motion.section 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/10 shadow-sm"
        >
          <h4 className="font-headline font-bold text-primary mb-6 uppercase tracking-widest text-[10px]">Frequency</h4>
          <div className="space-y-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Digest Time</label>
              <div className="relative group">
                <select className="w-full appearance-none bg-surface-container-highest border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer transition-all">
                  <option>08:00 AM</option>
                  <option>09:00 AM</option>
                  <option>10:00 AM</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant/50 w-4 h-4" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Notification Batching</label>
              <div className="relative group">
                <select className="w-full appearance-none bg-surface-container-highest border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer transition-all">
                  <option>Real-time</option>
                  <option>Hourly</option>
                  <option>Twice Daily</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant/50 w-4 h-4" />
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-primary text-on-primary rounded-2xl p-8 shadow-xl relative overflow-hidden"
        >
          <div className="relative z-10">
            <h4 className="font-headline font-bold text-lg mb-2">Focus Mode</h4>
            <p className="text-xs opacity-80 mb-6 font-medium leading-relaxed">Temporarily silence all notifications during deep work hours.</p>
            <button className="w-full bg-tertiary-fixed text-on-tertiary-fixed py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">Enable Now</button>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-10">
            <Moon className="w-24 h-24" />
          </div>
        </motion.section>

        {/* Quiet Hours */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-surface-container-lowest rounded-2xl p-8 border border-outline-variant/10 shadow-sm flex flex-col justify-between"
        >
          <div>
            <h4 className="font-headline font-bold text-primary mb-2">Quiet Hours</h4>
            <p className="text-xs text-on-surface-variant mb-6 font-medium">Define a schedule when all notifications are automatically muted.</p>
            <div className="flex items-center gap-2 mb-6">
              <div className="flex-1 bg-surface-container-low p-3 rounded-xl text-center border border-outline-variant/5">
                <span className="text-[10px] uppercase font-bold text-on-surface-variant block mb-1">From</span>
                <span className="font-manrope font-bold text-primary">10:00 PM</span>
              </div>
              <div className="w-4 h-[1px] bg-outline-variant/30"></div>
              <div className="flex-1 bg-surface-container-low p-3 rounded-xl text-center border border-outline-variant/5">
                <span className="text-[10px] uppercase font-bold text-on-surface-variant block mb-1">To</span>
                <span className="font-manrope font-bold text-primary">07:00 AM</span>
              </div>
            </div>
          </div>
          <button className="flex items-center justify-center gap-2 text-xs font-bold text-primary py-3 hover:bg-surface-container-high rounded-xl transition-all border border-primary/10">
            <History className="w-4 h-4" />
            Adjust Schedule
          </button>
        </motion.section>
      </div>
    </div>

    <motion.footer 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="mt-12 flex justify-end gap-4 pb-12"
    >
      <button className="px-6 py-3 rounded-full font-bold text-xs text-on-surface-variant hover:bg-surface-container-high transition-all uppercase tracking-widest">Discard Changes</button>
      <button className="px-10 py-3 rounded-full font-bold text-xs bg-atelier-gradient text-on-primary shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all uppercase tracking-widest">Save Preferences</button>
    </motion.footer>
  </section>
);

const SecurityContent = () => (
  <section className="w-full px-12 py-12">
    <motion.header 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-12"
    >
      <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Account Protection</p>
      <h2 className="font-headline text-4xl font-extrabold tracking-tight text-primary mb-2">Security Settings</h2>
    </motion.header>

    <div className="grid grid-cols-12 gap-8">
      {/* Change Password Section */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-2xl p-8 border border-outline-variant/15 shadow-sm transition-all hover:bg-surface-container-high/30"
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-primary">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-headline font-bold text-primary">Change Password</h3>
            <p className="text-sm text-on-surface-variant font-medium">Update your credentials to keep your atelier secure.</p>
          </div>
        </div>
        <form className="space-y-6 max-w-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-full flex flex-col gap-2">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Current Password</label>
              <input 
                className="w-full bg-surface-container-highest border-none rounded-xl px-4 py-3.5 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-outline/50" 
                placeholder="••••••••••••" 
                type="password"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">New Password</label>
              <input 
                className="w-full bg-surface-container-highest border-none rounded-xl px-4 py-3.5 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-outline/50" 
                placeholder="••••••••••••" 
                type="password"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Confirm New Password</label>
              <input 
                className="w-full bg-surface-container-highest border-none rounded-xl px-4 py-3.5 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-outline/50" 
                placeholder="••••••••••••" 
                type="password"
              />
            </div>
          </div>
          <div className="flex justify-end pt-4">
            <button className="bg-atelier-gradient text-on-primary px-8 py-3 rounded-full font-bold text-sm hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-primary/20" type="submit">
              Update Password
            </button>
          </div>
        </form>
      </motion.section>

      {/* Two-Factor Authentication */}
      <motion.section 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="col-span-12 lg:col-span-4 bg-surface-container-lowest rounded-2xl p-8 border border-outline-variant/15 shadow-sm transition-all hover:bg-surface-container-high/30"
      >
        <div className="h-full flex flex-col">
          <div className="w-12 h-12 rounded-2xl bg-tertiary-container flex items-center justify-center text-tertiary-fixed mb-6">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-headline font-bold text-primary mb-3">Two-Factor Authentication</h3>
          <p className="text-sm text-on-surface-variant mb-8 flex-1 font-medium leading-relaxed">Add an extra layer of security by requiring a code from your mobile device to sign in.</p>
          <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl border border-outline-variant/5">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-outline-variant rounded-full animate-pulse"></span>
              <span className="text-[10px] font-bold text-on-surface uppercase tracking-widest">Status: Disabled</span>
            </div>
            <button className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none bg-outline-variant/30">
              <span className="translate-x-0 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"></span>
            </button>
          </div>
          <button className="mt-6 w-full text-center text-xs font-bold text-primary hover:underline decoration-2 underline-offset-4 uppercase tracking-widest">Setup Authenticator App</button>
        </div>
      </motion.section>

      {/* Active Sessions */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="col-span-12 bg-surface-container-lowest rounded-2xl border border-outline-variant/15 shadow-sm overflow-hidden"
      >
        <div className="p-8 border-b border-outline-variant/10">
          <div className="flex justify-between items-end">
            <div>
              <h3 className="text-lg font-headline font-bold text-primary">Active Sessions</h3>
              <p className="text-sm text-on-surface-variant font-medium">Devices currently logged into your atelier account.</p>
            </div>
            <button className="text-[10px] font-bold text-error hover:bg-error/5 px-4 py-2 rounded-lg transition-colors uppercase tracking-widest">Terminate All Other Sessions</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-container-low/50">
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Device</th>
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Location</th>
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Last Active</th>
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {[
                { device: 'MacBook Pro 16"', meta: 'Chrome · MacOS Monterey', location: 'London, United Kingdom', status: 'Active Now', icon: Laptop, current: true },
                { device: 'iPhone 14 Pro', meta: 'Executive App · iOS 16.4', location: 'Paris, France', status: '2 hours ago', icon: Smartphone },
                { device: 'Windows Workstation', meta: 'Edge · Windows 11', location: 'Berlin, Germany', status: 'April 12, 2024', icon: Monitor }
              ].map((session, i) => (
                <tr key={i} className="group hover:bg-surface-container-high/20 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                        <session.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-primary text-sm">{session.device}</p>
                        <p className="text-xs text-on-surface-variant font-medium">{session.meta}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-outline" />
                      <span className="text-sm font-medium text-on-surface">{session.location}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    {session.current ? (
                      <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold uppercase tracking-widest">Active Now</span>
                    ) : (
                      <span className="text-sm text-on-surface-variant font-medium">{session.status}</span>
                    )}
                  </td>
                  <td className="px-8 py-6 text-right">
                    {session.current ? (
                      <span className="text-[10px] font-bold text-on-surface-variant italic uppercase tracking-widest">This Device</span>
                    ) : (
                      <button className="text-[10px] font-bold text-primary hover:text-error transition-colors uppercase tracking-widest">Logout</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-6 bg-surface-container-low/30 text-center">
          <button className="text-[10px] font-bold text-primary-container flex items-center justify-center gap-2 mx-auto hover:gap-3 transition-all uppercase tracking-widest">
            View Security Audit Log <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.section>

      {/* Security Score Card */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="col-span-12 bg-atelier-gradient rounded-2xl p-8 relative overflow-hidden group shadow-xl"
      >
        <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-700">
          <Shield className="w-48 h-48 fill-current text-white" />
        </div>
        <div className="relative z-10 max-w-lg">
          <h3 className="text-2xl font-headline font-extrabold text-white mb-4">Your Atelier is 85% Secure</h3>
          <p className="text-on-primary-container mb-6 font-medium leading-relaxed">Complete your profile security by enabling Two-Factor Authentication and reviewing active sessions from unfamiliar locations.</p>
          <div className="w-full bg-primary-container h-2 rounded-full overflow-hidden mb-8">
            <div className="bg-tertiary-fixed h-full w-[85%] rounded-full"></div>
          </div>
          <button className="bg-surface-container-lowest text-primary px-8 py-3 rounded-full font-bold text-xs shadow-xl uppercase tracking-widest hover:scale-105 transition-all">Complete Security Checklist</button>
        </div>
      </motion.section>
    </div>
  </section>
);

export const Settings = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'profile' | 'workspace' | 'notifications' | 'security'>('profile');

  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-surface">
      {/* Sub-Sidebar for Settings */}
      <aside className="w-64 bg-surface-container-low border-r border-outline-variant/10 flex flex-col py-8">
        <div className="px-8 mb-10">
          <h2 className="text-lg font-black text-primary font-headline tracking-tight">Settings</h2>
          <p className="text-xs text-on-surface-variant font-medium mt-1">Manage your workspace</p>
        </div>
        
        <nav className="flex-1 space-y-1">
          <SettingsNavItem 
            icon={User} 
            label="Profile" 
            active={activeTab === 'profile'} 
            onClick={() => setActiveTab('profile')}
          />
          <SettingsNavItem 
            icon={Building2} 
            label="Workspace" 
            active={activeTab === 'workspace'} 
            onClick={() => setActiveTab('workspace')}
          />
          <SettingsNavItem 
            icon={Bell} 
            label="Notifications" 
            active={activeTab === 'notifications'} 
            onClick={() => setActiveTab('notifications')}
          />
          <SettingsNavItem 
            icon={Shield} 
            label="Security" 
            active={activeTab === 'security'} 
            onClick={() => setActiveTab('security')}
          />
        </nav>

        <div className="px-8 mt-auto space-y-1">
          <SettingsNavItem 
            icon={HelpCircle} 
            label="Help Center" 
            onClick={() => {}} 
          />
          <button 
            onClick={() => navigate('/login')}
            className="flex items-center gap-3 py-3 px-8 text-on-surface-variant font-medium hover:text-primary transition-all w-full"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm tracking-tight">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Settings Content */}
      <main className="flex-1 overflow-y-auto custom-scrollbar">
        {activeTab === 'profile' && <ProfileContent />}
        {activeTab === 'workspace' && <WorkspaceContent />}
        {activeTab === 'notifications' && <NotificationsContent />}
        {activeTab === 'security' && <SecurityContent />}
      </main>
    </div>
  );
};


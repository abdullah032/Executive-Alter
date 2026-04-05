import { AlertCircle, Clock, CalendarDays } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { ProductivityChart } from '../components/ProductivityChart';
import { ActivityFeed } from '../components/ActivityFeed';
import { PriorityList } from '../components/PriorityList';
import { motion } from 'motion/react';

export const Dashboard = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12">
      {/* Hero Welcome */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-2"
      >
        <h2 className="text-5xl font-headline font-extrabold tracking-tight text-primary leading-tight">
          Good Morning, Alexander.
        </h2>
        <p className="text-on-surface-variant text-lg font-medium">
          You have <span className="text-primary font-bold">4 high-priority tasks</span> requiring your attention today.
        </p>
      </motion.section>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <StatCard 
            label="Overdue" 
            value="12" 
            trend="2 more than yesterday" 
            icon={AlertCircle} 
            variant="error" 
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <StatCard 
            label="Due Today" 
            value="08" 
            trend="4 completed so far" 
            icon={CalendarDays} 
            variant="primary" 
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <StatCard 
            label="Upcoming" 
            value="24" 
            trend="Next milestone in 2 days" 
            icon={CalendarDays} 
            variant="tertiary" 
          />
        </motion.div>
      </div>

      {/* Visual Progress & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div 
          className="lg:col-span-2"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <ProductivityChart />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <ActivityFeed />
        </motion.div>
      </div>

      {/* Priorities List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <PriorityList />
      </motion.div>
    </div>
  );
};

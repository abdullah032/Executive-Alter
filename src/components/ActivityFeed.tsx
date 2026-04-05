import { Edit3, CheckCircle2, UserPlus } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const activities = [
  {
    id: 1,
    user: "Jordan L.",
    action: "updated Task #142",
    detail: '"Marketing assets for Q4 launch"',
    time: "12 MIN AGO",
    icon: Edit3,
    iconBg: "bg-primary-container",
    iconColor: "text-on-primary",
  },
  {
    id: 2,
    user: "Sarah M.",
    action: "completed 3 tasks",
    detail: "Sprint Milestone A achieved.",
    time: "2 HOURS AGO",
    icon: CheckCircle2,
    iconBg: "bg-tertiary-container",
    iconColor: "text-tertiary-fixed",
  },
  {
    id: 3,
    user: "Team",
    action: "added new member",
    detail: "David Chen joined Workspace.",
    time: "5 HOURS AGO",
    icon: UserPlus,
    iconBg: "bg-surface-container-high",
    iconColor: "text-primary",
  }
];

export const ActivityFeed = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-lg font-headline font-bold text-on-surface tracking-tight">Activity</h3>
        <button className="text-xs text-primary font-bold hover:underline">View All</button>
      </div>
      <div className="bg-surface-container-highest/20 rounded-xl p-4 space-y-6">
        {activities.map((item, idx) => (
          <div key={item.id} className="flex space-x-4 relative">
            <div className="relative z-10">
              <div className={cn("w-10 h-10 rounded-full flex items-center justify-center", item.iconBg, item.iconColor)}>
                <item.icon className="w-5 h-5" />
              </div>
              {idx !== activities.length - 1 && (
                <div className="absolute top-10 left-1/2 -translate-x-1/2 w-0.5 h-10 bg-outline-variant/20"></div>
              )}
            </div>
            <div className="flex-grow pt-1">
              <p className="text-sm font-medium text-on-surface">
                <span className="font-bold">{item.user}</span> {item.action}
              </p>
              <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">{item.detail}</p>
              <span className="text-[10px] uppercase font-bold text-on-surface-variant/50 mt-2 block tracking-wider">
                {item.time}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

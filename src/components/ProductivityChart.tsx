import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { name: 'Mon', value: 40, active: false },
  { name: 'Tue', value: 65, active: false },
  { name: 'Wed', value: 90, active: true },
  { name: 'Thu', value: 55, active: false },
  { name: 'Fri', value: 75, active: false },
  { name: 'Sat', value: 30, active: false },
  { name: 'Sun', value: 20, active: false },
];

export const ProductivityChart = () => {
  return (
    <div className="bg-surface-container-low p-8 rounded-xl h-full flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h3 className="text-xl font-headline font-bold text-primary tracking-tight">Team Productivity</h3>
          <p className="text-on-surface-variant text-sm">Velocity metrics for the current sprint</p>
        </div>
        <select className="bg-surface-container-lowest border-none rounded-full text-xs font-bold px-4 py-2 focus:ring-1 focus:ring-primary cursor-pointer outline-none">
          <option>Last 7 Days</option>
          <option>Last 30 Days</option>
        </select>
      </div>

      <div className="flex-grow min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e0e3e5" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#43474e', fontSize: 12, fontWeight: 500 }}
              dy={10}
            />
            <YAxis hide />
            <Tooltip 
              cursor={{ fill: 'rgba(0, 32, 69, 0.05)' }}
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={40}>
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.active ? '#003d3e' : '#002045'} 
                  fillOpacity={entry.active ? 1 : 0.2} 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-8 pt-8 border-t border-outline-variant/20 flex items-center justify-between">
        <div className="flex -space-x-2">
          {[1, 2, 3].map((i) => (
            <img 
              key={i}
              className="w-8 h-8 rounded-full border-2 border-surface-container-low object-cover" 
              src={`https://picsum.photos/seed/user${i}/100/100`}
              alt="Team member"
              referrerPolicy="no-referrer"
            />
          ))}
          <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-[10px] font-bold text-primary border-2 border-surface-container-low">
            +8
          </div>
        </div>
        <div className="text-sm">
          <span className="font-bold text-primary">82%</span>
          <span className="text-on-surface-variant ml-1">efficiency rating</span>
        </div>
      </div>
    </div>
  );
};

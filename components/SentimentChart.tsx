import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

interface SentimentChartProps {
  // Merged data for easier rendering
  data: any[]; 
  // Keys to identify data series
  seriesKeys: {
    main: { positive: string, negative: string, neutral: string };
    competitors: { name: string, positive: string, negative: string, neutral: string }[];
  }
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-4 bg-gray-800/80 backdrop-blur-sm border border-gray-600 rounded-lg shadow-lg text-white">
        <p className="label font-bold text-lg">{`${label}`}</p>
        {payload.map((pld: any) => (
          <div key={pld.dataKey} style={{ color: pld.stroke }} className="flex justify-between items-center space-x-4">
            <span>{`${pld.name}:`}</span>
            <span className="font-semibold">{pld.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const SentimentChart: React.FC<SentimentChartProps> = ({ data, seriesKeys }) => {
  const competitorColors = ['#38BDF8', '#F472B6', '#FBBF24', '#34D399', '#A78BFA'];

  return (
    <div className="bg-bg-card p-6 rounded-xl shadow-lg h-[450px] w-full">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-neutral-light mb-1">Sentiment Volume Over Time</h3>
        <p className="text-sm text-neutral-medium">Click legend items to toggle visibility</p>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 0,
            bottom: 40, // Increased bottom margin for legend
          }}
        >
          <defs>
            <linearGradient id="colorPositive" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22C55E" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorNegative" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#EF4444" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorNeutral" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6B7280" stopOpacity={0.7}/>
              <stop offset="95%" stopColor="#6B7280" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="date" stroke="#9CA3AF" tick={{ fill: '#9CA3AF' }} />
          <YAxis stroke="#9CA3AF" tick={{ fill: '#9CA3AF' }} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(107, 114, 128, 0.1)' }} />
          <Legend wrapperStyle={{ color: '#F3F4F6', paddingBottom: '20px', bottom: 0, left: 20 }} />
          
          {/* Main Project Areas - Thicker lines for emphasis */}
          <Area type="monotone" dataKey={seriesKeys.main.positive} name="Positive (You)" stroke="#22C55E" fillOpacity={1} fill="url(#colorPositive)" strokeWidth={3} />
          <Area type="monotone" dataKey={seriesKeys.main.negative} name="Negative (You)" stroke="#EF4444" fillOpacity={1} fill="url(#colorNegative)" strokeWidth={3} />
          <Area type="monotone" dataKey={seriesKeys.main.neutral} name="Neutral (You)" stroke="#6B7280" fillOpacity={1} fill="url(#colorNeutral)" strokeWidth={1.5} />
          
           {/* Competitor Areas - Thinner, dashed lines */}
          {seriesKeys.competitors.map((comp, index) => {
            const color = competitorColors[index % competitorColors.length];
            return (
              <React.Fragment key={comp.name}>
                <Area type="monotone" dataKey={comp.positive} name={`${comp.name} (Positive)`} stroke={color} fill="transparent" strokeWidth={1.5} strokeDasharray="5 5" />
                <Area type="monotone" dataKey={comp.negative} name={`${comp.name} (Negative)`} stroke={color} fill="transparent" strokeWidth={1.5} strokeDasharray="5 5" />
              </React.Fragment>
            )
          })}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SentimentChart;
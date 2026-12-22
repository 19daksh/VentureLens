import React from 'react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
} from 'recharts';
import { FullAnalysis } from '../types/analysis';
import { useTheme } from '../context/ThemeContext';

interface RadarScoreChartProps {
  analysis: FullAnalysis;
  height?: number;
}

export const RadarScoreChart: React.FC<RadarScoreChartProps> = ({ analysis, height = 300 }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const data = [
    { subject: 'Customer Need', score: analysis.problem_score, fullMark: 100 },
    { subject: 'Market Size', score: analysis.market_score, fullMark: 100 },
    { subject: 'Hard to Copy', score: analysis.competition_score, fullMark: 100 },
    { subject: 'Money Potential', score: analysis.revenue_score, fullMark: 100 },
    { subject: 'Easy to Build', score: analysis.technical_score, fullMark: 100 },
  ];

  return (
    <div className="w-full h-full min-h-[280px] flex items-center justify-center transition-all duration-700 animate-in fade-in zoom-in-95">
      <ResponsiveContainer width="100%" height={height}>
        <RadarChart cx="50%" cy="50%" outerRadius="72%" data={data}>
          <PolarGrid stroke={isDark ? '#334155' : '#DCD8E8'} strokeDasharray="3 3" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: isDark ? '#cbd5e1' : '#252238', fontSize: 11, fontWeight: 600 }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            tick={{ fill: isDark ? '#94a3b8' : '#696579', fontSize: 10 }}
            stroke={isDark ? '#475569' : '#DCD8E8'}
          />
          <Tooltip
            formatter={(value: any) => [`${value}/100`, 'Idea Score']}
            contentStyle={{
              backgroundColor: isDark ? '#0f172a' : '#F7F6F8',
              borderRadius: '8px',
              border: isDark ? '1px solid #334155' : '1px solid #DCD8E8',
              color: isDark ? '#fff' : '#252238',
              fontSize: '12px',
              fontWeight: 500,
            }}
          />
          <Radar
            name="Startup Score"
            dataKey="score"
            stroke={isDark ? '#6366f1' : '#5141D9'}
            fill={isDark ? '#6366f1' : '#6757E8'}
            fillOpacity={isDark ? 0.45 : 0.28}
            strokeWidth={2.5}
            isAnimationActive={true}
            animationDuration={850}
            animationEasing="ease-out"
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

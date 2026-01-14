import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const CategoryPerformanceChart = ({ data }) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover p-12 rounded-md shadow-lg border border-border">
          <p className="text-sm font-body font-medium text-popover-foreground mb-6">
            {label}
          </p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm font-caption" style={{ color: entry?.color }}>
              {entry?.name}: <span className="font-semibold data-text">{entry?.value?.toLocaleString('es-ES')}</span> unidades
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis 
          dataKey="category" 
          stroke="var(--color-muted-foreground)"
          style={{ fontSize: '12px', fontFamily: 'Source Sans 3' }}
        />
        <YAxis 
          stroke="var(--color-muted-foreground)"
          style={{ fontSize: '12px', fontFamily: 'Source Sans 3' }}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend 
          wrapperStyle={{ fontSize: '14px', fontFamily: 'Source Sans 3' }}
        />
        <Bar 
          dataKey="movimientos" 
          fill="var(--color-accent)" 
          radius={[8, 8, 0, 0]}
          name="Movimientos"
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default CategoryPerformanceChart;
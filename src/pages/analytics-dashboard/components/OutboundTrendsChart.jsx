import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const OutboundTrendsChart = ({ data }) => {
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
      <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis 
          dataKey="month" 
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
        <Line 
          type="monotone" 
          dataKey="salidas" 
          stroke="var(--color-primary)" 
          strokeWidth={2}
          dot={{ fill: 'var(--color-primary)', r: 4 }}
          activeDot={{ r: 6 }}
          name="Salidas"
        />
        <Line 
          type="monotone" 
          dataKey="entradas" 
          stroke="var(--color-success)" 
          strokeWidth={2}
          dot={{ fill: 'var(--color-success)', r: 4 }}
          activeDot={{ r: 6 }}
          name="Entradas"
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default OutboundTrendsChart;
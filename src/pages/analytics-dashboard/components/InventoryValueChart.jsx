import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const InventoryValueChart = ({ data }) => {
  const COLORS = [
    'var(--color-primary)',
    'var(--color-accent)',
    'var(--color-success)',
    'var(--color-warning)',
    '#8B5CF6',
    '#EC4899'
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover p-12 rounded-md shadow-lg border border-border">
          <p className="text-sm font-body font-medium text-popover-foreground mb-6">
            {payload?.[0]?.name}
          </p>
          <p className="text-sm font-caption text-muted-foreground">
            Valor: <span className="font-semibold data-text text-foreground">€{payload?.[0]?.value?.toLocaleString('es-ES')}</span>
          </p>
          <p className="text-sm font-caption text-muted-foreground">
            Porcentaje: <span className="font-semibold data-text text-foreground">{payload?.[0]?.payload?.percentage}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={400}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percentage }) => `${name}: ${percentage}%`}
          outerRadius={120}
          fill="#8884d8"
          dataKey="value"
        >
          {data?.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS?.[index % COLORS?.length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend 
          wrapperStyle={{ fontSize: '14px', fontFamily: 'Source Sans 3' }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default InventoryValueChart;
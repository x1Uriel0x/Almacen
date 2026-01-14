import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MovementChart = ({ chartData }) => {
  const [chartType, setChartType] = useState('line');

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-md shadow-lg p-12">
          <p className="text-sm font-heading font-semibold text-popover-foreground mb-8">
            {label}
          </p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center justify-between gap-18 mb-4">
              <span className="text-xs font-caption text-muted-foreground">
                {entry?.name}:
              </span>
              <span className="text-sm font-body font-medium text-popover-foreground data-text">
                {entry?.value?.toLocaleString('es-ES')}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg shadow-md p-18 md:p-24 lg:p-32">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-24 gap-12">
        <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
          Tendencias de Movimiento
        </h2>
        <div className="flex items-center gap-12">
          <Button
            variant={chartType === 'line' ? 'default' : 'outline'}
            size="sm"
            iconName="TrendingUp"
            onClick={() => setChartType('line')}
          >
            Línea
          </Button>
          <Button
            variant={chartType === 'bar' ? 'default' : 'outline'}
            size="sm"
            iconName="BarChart3"
            onClick={() => setChartType('bar')}
          >
            Barras
          </Button>
        </div>
      </div>
      <div className="w-full h-[300px] md:h-[400px]" aria-label="Gráfico de tendencias de movimiento">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'line' ? (
            <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="date" 
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: '12px', fontFamily: 'Inter, sans-serif' }}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: '12px', fontFamily: 'JetBrains Mono, monospace' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                wrapperStyle={{ fontSize: '12px', fontFamily: 'Inter, sans-serif' }}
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
              <Line 
                type="monotone" 
                dataKey="salidas" 
                stroke="var(--color-warning)" 
                strokeWidth={2}
                dot={{ fill: 'var(--color-warning)', r: 4 }}
                activeDot={{ r: 6 }}
                name="Salidas"
              />
            </LineChart>
          ) : (
            <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="date" 
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: '12px', fontFamily: 'Inter, sans-serif' }}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: '12px', fontFamily: 'JetBrains Mono, monospace' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                wrapperStyle={{ fontSize: '12px', fontFamily: 'Inter, sans-serif' }}
              />
              <Bar 
                dataKey="entradas" 
                fill="var(--color-success)" 
                radius={[4, 4, 0, 0]}
                name="Entradas"
              />
              <Bar 
                dataKey="salidas" 
                fill="var(--color-warning)" 
                radius={[4, 4, 0, 0]}
                name="Salidas"
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-18 mt-24 pt-24 border-t border-border">
        <div className="flex items-center gap-12">
          <div className="w-12 h-12 bg-success rounded-sm" />
          <div className="flex flex-col">
            <span className="text-xs font-caption text-muted-foreground">Total Entradas</span>
            <span className="text-sm md:text-base font-body font-semibold text-foreground data-text">
              {chartData?.reduce((sum, item) => sum + item?.entradas, 0)?.toLocaleString('es-ES')}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-12">
          <div className="w-12 h-12 bg-warning rounded-sm" />
          <div className="flex flex-col">
            <span className="text-xs font-caption text-muted-foreground">Total Salidas</span>
            <span className="text-sm md:text-base font-body font-semibold text-foreground data-text">
              {chartData?.reduce((sum, item) => sum + item?.salidas, 0)?.toLocaleString('es-ES')}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-12">
          <div className="w-12 h-12 bg-primary rounded-sm" />
          <div className="flex flex-col">
            <span className="text-xs font-caption text-muted-foreground">Diferencia</span>
            <span className="text-sm md:text-base font-body font-semibold text-foreground data-text">
              {(chartData?.reduce((sum, item) => sum + item?.entradas, 0) - chartData?.reduce((sum, item) => sum + item?.salidas, 0))?.toLocaleString('es-ES')}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-12">
          <Icon name="Activity" size={24} className="text-accent" />
          <div className="flex flex-col">
            <span className="text-xs font-caption text-muted-foreground">Promedio Diario</span>
            <span className="text-sm md:text-base font-body font-semibold text-foreground data-text">
              {Math.round((chartData?.reduce((sum, item) => sum + item?.entradas + item?.salidas, 0)) / chartData?.length)?.toLocaleString('es-ES')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovementChart;
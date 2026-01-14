import React from 'react';
import Icon from '../../../components/AppIcon';

const MovementSummary = ({ statistics }) => {
  const summaryCards = [
    {
      id: 1,
      title: 'Total Movimientos',
      value: statistics?.totalMovements?.toLocaleString('es-ES'),
      icon: 'Activity',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      trend: statistics?.movementsTrend,
      trendLabel: 'vs. mes anterior'
    },
    {
      id: 2,
      title: 'Entradas',
      value: statistics?.totalEntries?.toLocaleString('es-ES'),
      icon: 'ArrowDownCircle',
      color: 'text-success',
      bgColor: 'bg-success/10',
      trend: statistics?.entriesTrend,
      trendLabel: 'vs. mes anterior'
    },
    {
      id: 3,
      title: 'Salidas',
      value: statistics?.totalExits?.toLocaleString('es-ES'),
      icon: 'ArrowUpCircle',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      trend: statistics?.exitsTrend,
      trendLabel: 'vs. mes anterior'
    },
    {
      id: 4,
      title: 'Discrepancias',
      value: statistics?.discrepancies?.toLocaleString('es-ES'),
      icon: 'AlertTriangle',
      color: 'text-error',
      bgColor: 'bg-error/10',
      trend: statistics?.discrepanciesTrend,
      trendLabel: 'vs. mes anterior'
    }
  ];

  const getTrendIcon = (trend) => {
    if (trend > 0) return 'TrendingUp';
    if (trend < 0) return 'TrendingDown';
    return 'Minus';
  };

  const getTrendColor = (trend) => {
    if (trend > 0) return 'text-success';
    if (trend < 0) return 'text-error';
    return 'text-muted-foreground';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-18 md:gap-24 mb-24">
      {summaryCards?.map((card) => (
        <div
          key={card?.id}
          className="bg-card rounded-lg shadow-md p-18 md:p-24 transition-smooth hover:shadow-lg"
        >
          <div className="flex items-start justify-between mb-18">
            <div className={`flex items-center justify-center w-48 h-48 md:w-56 md:h-56 ${card?.bgColor} rounded-lg`}>
              <Icon name={card?.icon} size={24} className={card?.color} />
            </div>
            <div className={`flex items-center gap-6 ${getTrendColor(card?.trend)}`}>
              <Icon name={getTrendIcon(card?.trend)} size={16} />
              <span className="text-xs md:text-sm font-caption font-medium">
                {Math.abs(card?.trend)}%
              </span>
            </div>
          </div>

          <h3 className="text-sm md:text-base font-caption text-muted-foreground mb-6">
            {card?.title}
          </h3>
          <p className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-6">
            {card?.value}
          </p>
          <p className="text-xs font-caption text-muted-foreground">
            {card?.trendLabel}
          </p>
        </div>
      ))}
    </div>
  );
};

export default MovementSummary;
import React from 'react';
import Icon from '../../../components/AppIcon';

const KPICard = ({ title, value, change, changeType, icon, iconColor }) => {
  const getChangeColor = () => {
    if (changeType === 'positive') return 'text-success';
    if (changeType === 'negative') return 'text-error';
    return 'text-muted-foreground';
  };

  const getChangeIcon = () => {
    if (changeType === 'positive') return 'TrendingUp';
    if (changeType === 'negative') return 'TrendingDown';
    return 'Minus';
  };

  return (
    <div className="bg-card rounded-lg p-6 shadow-md border border-border hover:shadow-lg transition-smooth">

      {/* Ícono arriba a la izquierda */}
      <div
        className="flex items-center justify-center w-12 h-12 rounded-lg mb-4"
        style={{ backgroundColor: `${iconColor}15` }}
      >
        <Icon name={icon} size={24} color={iconColor} />
      </div>

      {/* Texto */}
      <p className="text-sm font-caption text-muted-foreground mb-1">
        {title}
      </p>

      <h3 className="text-2xl font-heading font-semibold text-foreground data-text mb-2">
        {value}
      </h3>

      {/* Cambio */}
      <div className={`flex items-center text-sm font-body ${getChangeColor()}`}>
        <Icon name={getChangeIcon()} size={16} className="mr-1" />
        <span className="font-medium">{change}</span>
        <span className="text-muted-foreground ml-2">vs mes anterior</span>
      </div>
    </div>
  );
};
export default KPICard;

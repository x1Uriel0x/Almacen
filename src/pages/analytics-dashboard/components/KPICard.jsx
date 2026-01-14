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
    <div className="bg-card rounded-lg p-18 md:p-24 lg:p-28 shadow-md border border-border transition-smooth hover:shadow-lg">
      <div className="flex items-start justify-between mb-12">
        <div className="flex-1">
          <p className="text-sm md:text-base font-caption text-muted-foreground mb-6">
            {title}
          </p>
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-heading font-semibold text-foreground data-text">
            {value}
          </h3>
        </div>
        <div 
          className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-lg transition-smooth"
          style={{ backgroundColor: `${iconColor}15` }}
        >
          <Icon name={icon} size={24} color={iconColor} />
        </div>
      </div>
      <div className={`flex items-center text-sm md:text-base font-body ${getChangeColor()}`}>
        <Icon name={getChangeIcon()} size={16} className="mr-6" />
        <span className="font-medium">{change}</span>
        <span className="text-muted-foreground ml-6">vs mes anterior</span>
      </div>
    </div>
  );
};

export default KPICard;
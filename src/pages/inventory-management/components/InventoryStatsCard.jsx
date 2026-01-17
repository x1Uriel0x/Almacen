import React from 'react';
import Icon from '../../../components/AppIcon';

const InventoryStatsCard = ({ icon, label, value, trend, trendValue, variant = 'default' }) => {
  const variantStyles = {
    default: 'bg-gradient-to-br from-card to-muted/30 border-border shadow-lg',
    success: 'bg-gradient-to-br from-success/20 to-success/5 border-success/30 shadow-lg shadow-success/10',
    warning: 'bg-gradient-to-br from-warning/20 to-warning/5 border-warning/30 shadow-lg shadow-warning/10',
    error: 'bg-gradient-to-br from-error/20 to-error/5 border-error/30 shadow-lg shadow-error/10',
    primary: 'bg-gradient-to-br from-primary/20 to-primary/5 border-primary/30 shadow-lg shadow-primary/10'
  };

  const iconContainerStyles = {
    default: 'bg-gradient-to-br from-background to-muted/50 shadow-md',
    success: 'bg-gradient-to-br from-success/30 to-success/10 shadow-md shadow-success/20',
    warning: 'bg-gradient-to-br from-warning/30 to-warning/10 shadow-md shadow-warning/20',
    error: 'bg-gradient-to-br from-error/30 to-error/10 shadow-md shadow-error/20',
    primary: 'bg-gradient-to-br from-primary/30 to-primary/10 shadow-md shadow-primary/20'
  };

  const iconColors = {
    default: 'var(--color-foreground)',
    success: 'var(--color-success)',
    warning: 'var(--color-warning)',
    error: 'var(--color-error)',
    primary: 'var(--color-primary)'
  };

  return (
    <div className={`${variantStyles?.[variant]} border-2 rounded-xl p-24 md:p-28 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] hover:-translate-y-1 relative`}>
      <div className="absolute top-6 left-6">
        <div className={`flex items-center justify-center w-[56px] h-[56px] md:w-[64px] md:h-[64px] ${iconContainerStyles?.[variant]} rounded-xl`}>
          <Icon name={icon} size={20} color={iconColors?.[variant]} />
        </div>
      </div>
      {trend && (
        <div className="absolute top-6 right-6">
          <div className={`flex items-center space-x-6 px-12 py-6 rounded-lg shadow-sm ${
            trend === 'up' ? 'bg-success/20 text-success border border-success/30' : 'bg-error/20 text-error border border-error/30'
          }`}>
            <Icon name={trend === 'up' ? 'TrendingUp' : 'TrendingDown'} size={16} />
            <span className="text-sm font-caption font-semibold">{trendValue}</span>
          </div>
        </div>
      )}
      <div className="pt-20 md:pt-24">
        <p className="text-sm md:text-base font-caption text-muted-foreground mb-6 font-medium uppercase tracking-wide">{label}</p>
        <p className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground data-text">
          {value}
        </p>
      </div>
    </div>
  );
};    

export default InventoryStatsCard;
import React from 'react';
import Icon from '../../../components/AppIcon';

const PredictiveAnalyticsPanel = ({ predictions }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'text-error bg-error/10 border-error';
      case 'medium':
        return 'text-warning bg-warning/10 border-warning';
      case 'low':
        return 'text-success bg-success/10 border-success';
      default:
        return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high':
        return 'AlertTriangle';
      case 'medium':
        return 'AlertCircle';
      case 'low':
        return 'CheckCircle2';
      default:
        return 'Info';
    }
  };

  return (
    <div className="bg-card rounded-lg p-18 md:p-24 lg:p-28 shadow-md border border-border">
      <div className="flex items-center justify-between mb-18">
        <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground">
          Análisis Predictivo
        </h3>
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
          <Icon name="TrendingUp" size={20} color="var(--color-primary)" />
        </div>
      </div>
      <div className="space-y-12">
        {predictions?.map((prediction) => (
          <div 
            key={prediction?.id}
            className={`p-18 rounded-lg border-l-4 ${getSeverityColor(prediction?.severity)}`}
          >
            <div className="flex items-start gap-12">
              <Icon 
                name={getSeverityIcon(prediction?.severity)} 
                size={20} 
                className="flex-shrink-0 mt-2"
              />
              <div className="flex-1">
                <h4 className="text-sm md:text-base font-body font-semibold mb-4">
                  {prediction?.product}
                </h4>
                <p className="text-sm font-caption text-muted-foreground mb-8">
                  {prediction?.message}
                </p>
                <div className="flex flex-wrap gap-12 text-xs md:text-sm font-caption">
                  <span className="text-muted-foreground">
                    Stock actual: <span className="font-semibold data-text text-foreground">{prediction?.currentStock}</span>
                  </span>
                  <span className="text-muted-foreground">
                    Recomendado: <span className="font-semibold data-text text-foreground">{prediction?.recommendedStock}</span>
                  </span>
                  <span className="text-muted-foreground">
                    Días restantes: <span className="font-semibold data-text text-foreground">{prediction?.daysRemaining}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PredictiveAnalyticsPanel;
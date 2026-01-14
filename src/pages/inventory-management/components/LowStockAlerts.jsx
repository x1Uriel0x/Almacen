import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LowStockAlerts = ({ alerts, onViewProduct, onReorder }) => {
  if (alerts?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-24 text-center">
        <div className="flex items-center justify-center w-[64px] h-[64px] bg-success/10 rounded-full mx-auto mb-12">
          <Icon name="CheckCircle2" size={32} color="var(--color-success)" />
        </div>
        <h3 className="text-lg font-heading font-semibold text-foreground mb-8">
          Sin Alertas de Stock
        </h3>
        <p className="text-sm font-body text-muted-foreground">
          Todos los productos tienen niveles de stock adecuados
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="bg-warning/10 border-b border-warning px-18 py-12">
        <div className="flex items-center space-x-12">
          <Icon name="AlertTriangle" size={20} color="var(--color-warning)" />
          <h3 className="text-sm font-heading font-semibold text-warning-foreground">
            Alertas de Stock Bajo ({alerts?.length})
          </h3>
        </div>
      </div>
      <div className="divide-y divide-border max-h-[400px] overflow-y-auto">
        {alerts?.map((alert) => (
          <div key={alert?.id} className="p-18 hover:bg-muted/50 transition-smooth">
            <div className="flex items-start justify-between mb-8">
              <div className="flex-1">
                <h4 className="text-sm font-body font-medium text-foreground mb-4">
                  {alert?.productName}
                </h4>
                <p className="text-xs font-caption text-muted-foreground data-text">
                  {alert?.productCode}
                </p>
              </div>
              <span className="text-lg font-body font-semibold text-warning data-text">
                {alert?.currentStock}
              </span>
            </div>

            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center space-x-12 text-xs font-caption text-muted-foreground">
                <div className="flex items-center space-x-4">
                  <Icon name="MapPin" size={12} />
                  <span>{alert?.location}</span>
                </div>
                <span>•</span>
                <span>Mínimo: {alert?.minStock}</span>
              </div>
            </div>

            <div className="flex items-center gap-8">
              <Button
                variant="outline"
                size="xs"
                iconName="Eye"
                iconPosition="left"
                onClick={() => onViewProduct(alert)}
                fullWidth
              >
                Ver Producto
              </Button>
              <Button
                variant="default"
                size="xs"
                iconName="ShoppingCart"
                iconPosition="left"
                onClick={() => onReorder(alert)}
                fullWidth
              >
                Reordenar
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LowStockAlerts;
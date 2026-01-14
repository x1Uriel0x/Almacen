import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const InventoryMobileCard = ({ 
  product, 
  isSelected,
  onSelect,
  onEdit,
  onViewHistory,
  onAdjustStock
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusBadge = (status) => {
    const badges = {
      in_stock: { bg: 'bg-success/10', text: 'text-success', label: 'En Stock', icon: 'CheckCircle2' },
      low_stock: { bg: 'bg-warning/10', text: 'text-warning', label: 'Stock Bajo', icon: 'AlertTriangle' },
      out_of_stock: { bg: 'bg-error/10', text: 'text-error', label: 'Sin Stock', icon: 'XCircle' },
      overstocked: { bg: 'bg-primary/10', text: 'text-primary', label: 'Exceso', icon: 'TrendingUp' }
    };
    
    const badge = badges?.[status] || badges?.in_stock;
    
    return (
      <div className={`${badge?.bg} ${badge?.text} flex items-center space-x-6 px-12 py-8 rounded-md`}>
        <Icon name={badge?.icon} size={14} />
        <span className="text-xs font-caption font-medium">{badge?.label}</span>
      </div>
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg p-18 mb-12 transition-smooth hover:shadow-md">
      <div className="flex items-start justify-between mb-12">
        <div className="flex items-start space-x-12 flex-1">
          <Checkbox
            checked={isSelected}
            onChange={(e) => onSelect(product?.id, e?.target?.checked)}
          />
          <div className="flex-1">
            <h3 className="text-base font-heading font-semibold text-foreground mb-4">
              {product?.name}
            </h3>
            <p className="text-sm font-caption text-muted-foreground data-text">
              {product?.code}
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-8 rounded-md hover:bg-muted transition-smooth"
          aria-label={isExpanded ? 'Contraer' : 'Expandir'}
        >
          <Icon 
            name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
            size={20} 
            className="text-muted-foreground"
          />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-12 mb-12">
        <div>
          <p className="text-xs font-caption text-muted-foreground mb-4">Stock Actual</p>
          <p className="text-lg font-body font-semibold text-foreground data-text">
            {product?.stock?.toLocaleString('es-ES')}
          </p>
        </div>
        <div>
          <p className="text-xs font-caption text-muted-foreground mb-4">Ubicación</p>
          <div className="flex items-center space-x-6">
            <Icon name="MapPin" size={14} className="text-muted-foreground" />
            <p className="text-sm font-body text-foreground">{product?.location}</p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between mb-12">
        <span className="text-xs font-caption text-muted-foreground">
          {product?.category}
        </span>
        {getStatusBadge(product?.status)}
      </div>
      {isExpanded && (
        <div className="pt-12 border-t border-border space-y-12">
          <div>
            <p className="text-xs font-caption text-muted-foreground mb-4">Último Movimiento</p>
            <p className="text-sm font-body text-foreground">
              {new Date(product.lastMovement)?.toLocaleDateString('es-ES', {
                day: '2-digit',
                month: 'long',
                year: 'numeric'
              })}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8">
            <Button
              variant="outline"
              size="sm"
              iconName="Edit"
              onClick={() => onEdit(product)}
              fullWidth
            >
              Editar
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="History"
              onClick={() => onViewHistory(product)}
              fullWidth
            >
              Historial
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="Settings"
              onClick={() => onAdjustStock(product)}
              fullWidth
            >
              Ajustar
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryMobileCard;
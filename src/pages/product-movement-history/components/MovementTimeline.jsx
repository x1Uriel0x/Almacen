import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const MovementTimeline = ({ movements, onViewDetails }) => {
  const getMovementTypeStyle = (type) => {
    const styles = {
      entrada: {
        bg: 'bg-success/10',
        text: 'text-success',
        icon: 'ArrowDownCircle',
        borderColor: 'border-success'
      },
      salida: {
        bg: 'bg-warning/10',
        text: 'text-warning',
        icon: 'ArrowUpCircle',
        borderColor: 'border-warning'
      },
      ajuste: {
        bg: 'bg-primary/10',
        text: 'text-primary',
        icon: 'Edit',
        borderColor: 'border-primary'
      },
      transferencia: {
        bg: 'bg-accent/10',
        text: 'text-accent',
        icon: 'ArrowRightLeft',
        borderColor: 'border-accent'
      }
    };
    return styles?.[type] || styles?.entrada;
  };

  return (
    <div className="space-y-18">
      {movements?.map((movement, index) => {
        const typeStyle = getMovementTypeStyle(movement?.type);
        return (
          <div key={movement?.id} className="relative">
            {index !== movements?.length - 1 && (
              <div className="absolute left-24 top-72 bottom-0 w-2 bg-border" />
            )}
            <div className="bg-card rounded-lg shadow-md p-18 transition-smooth hover:shadow-lg">
              <div className="flex items-start gap-18">
                <div className={`flex items-center justify-center w-48 h-48 ${typeStyle?.bg} rounded-full flex-shrink-0 relative z-10`}>
                  <Icon name={typeStyle?.icon} size={24} className={typeStyle?.text} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-12 mb-12">
                    <div className="flex items-center gap-12">
                      <span className={`text-sm font-caption font-semibold ${typeStyle?.text} capitalize`}>
                        {movement?.type}
                      </span>
                      <span className="text-xs font-caption text-muted-foreground">
                        {new Date(movement.date)?.toLocaleDateString('es-ES', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric'
                        })} • {new Date(movement.date)?.toLocaleTimeString('es-ES', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Eye"
                      onClick={() => onViewDetails(movement)}
                    >
                      Detalles
                    </Button>
                  </div>

                  <div className="flex items-center gap-12 mb-12">
                    <div className="w-56 h-56 rounded-md overflow-hidden flex-shrink-0">
                      <Image
                        src={movement?.productImage}
                        alt={movement?.productImageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-body font-semibold text-foreground truncate">
                        {movement?.productName}
                      </h3>
                      <p className="text-sm font-caption text-muted-foreground">
                        {movement?.productCode}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-12 mb-12">
                    <div className="flex items-center gap-8">
                      <Icon name="Package" size={16} className="text-muted-foreground" />
                      <span className="text-sm font-body text-foreground">
                        <span className="font-medium data-text">{movement?.quantity?.toLocaleString('es-ES')}</span> unidades
                      </span>
                    </div>
                    <div className="flex items-center gap-8">
                      <Icon name="MapPin" size={16} className="text-muted-foreground" />
                      <span className="text-sm font-body text-foreground truncate">
                        {movement?.locationFrom}
                      </span>
                    </div>
                  </div>

                  {movement?.locationTo && (
                    <div className="flex items-center gap-8 mb-12 p-12 bg-muted/50 rounded-md">
                      <Icon name="ArrowRight" size={16} className="text-primary" />
                      <span className="text-sm font-body text-foreground">
                        Transferido a: <span className="font-medium">{movement?.locationTo}</span>
                      </span>
                    </div>
                  )}

                  <div className="flex items-center gap-12 pt-12 border-t border-border">
                    <div className="w-24 h-24 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src={movement?.userAvatar}
                        alt={movement?.userAvatarAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-sm font-caption text-muted-foreground">
                      Realizado por <span className="font-medium text-foreground">{movement?.userName}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MovementTimeline;
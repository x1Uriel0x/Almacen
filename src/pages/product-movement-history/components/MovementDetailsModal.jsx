import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const MovementDetailsModal = ({ movement, onClose }) => {
  if (!movement) return null;

  const getMovementTypeStyle = (type) => {
    const styles = {
      entrada: {
        bg: 'bg-success/10',
        text: 'text-success',
        icon: 'ArrowDownCircle'
      },
      salida: {
        bg: 'bg-warning/10',
        text: 'text-warning',
        icon: 'ArrowUpCircle'
      },
      ajuste: {
        bg: 'bg-primary/10',
        text: 'text-primary',
        icon: 'Edit'
      },
      transferencia: {
        bg: 'bg-accent/10',
        text: 'text-accent',
        icon: 'ArrowRightLeft'
      }
    };
    return styles?.[type] || styles?.entrada;
  };

  const typeStyle = getMovementTypeStyle(movement?.type);

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-modal flex items-center justify-center p-18">
      <div className="bg-card rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border p-24 flex items-center justify-between z-10">
          <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
            Detalles del Movimiento
          </h2>
          <button
            onClick={onClose}
            className="p-8 rounded-md hover:bg-muted transition-smooth"
            aria-label="Cerrar modal"
          >
            <Icon name="X" size={24} className="text-muted-foreground" />
          </button>
        </div>

        <div className="p-24 space-y-24">
          <div className="flex items-start gap-18 p-18 bg-muted/50 rounded-lg">
            <div className={`flex items-center justify-center w-56 h-56 ${typeStyle?.bg} rounded-lg flex-shrink-0`}>
              <Icon name={typeStyle?.icon} size={28} className={typeStyle?.text} />
            </div>
            <div className="flex-1">
              <div className={`inline-flex items-center gap-8 px-12 py-6 rounded-md ${typeStyle?.bg} mb-8`}>
                <span className={`text-sm font-caption font-semibold ${typeStyle?.text} capitalize`}>
                  {movement?.type}
                </span>
              </div>
              <p className="text-sm font-caption text-muted-foreground">
                ID de Transacción: <span className="font-medium text-foreground data-text">{movement?.transactionId}</span>
              </p>
            </div>
          </div>

          <div className="space-y-18">
            <h3 className="text-lg font-heading font-semibold text-foreground">
              Información del Producto
            </h3>
            <div className="flex items-center gap-18 p-18 bg-muted/50 rounded-lg">
              <div className="w-80 h-80 rounded-md overflow-hidden flex-shrink-0">
                <Image
                  src={movement?.productImage}
                  alt={movement?.productImageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h4 className="text-base font-body font-semibold text-foreground mb-4">
                  {movement?.productName}
                </h4>
                <p className="text-sm font-caption text-muted-foreground mb-8">
                  Código: <span className="font-medium text-foreground data-text">{movement?.productCode}</span>
                </p>
                <div className="flex items-center gap-8">
                  <Icon name="Package" size={16} className="text-primary" />
                  <span className="text-sm font-body text-foreground">
                    Cantidad: <span className="font-semibold data-text">{movement?.quantity?.toLocaleString('es-ES')}</span> unidades
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-18">
            <div className="space-y-12">
              <h3 className="text-lg font-heading font-semibold text-foreground">
                Fecha y Hora
              </h3>
              <div className="p-18 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-12 mb-8">
                  <Icon name="Calendar" size={18} className="text-primary" />
                  <span className="text-sm font-body text-foreground">
                    {new Date(movement.date)?.toLocaleDateString('es-ES', {
                      weekday: 'long',
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-12">
                  <Icon name="Clock" size={18} className="text-primary" />
                  <span className="text-sm font-body text-foreground">
                    {new Date(movement.date)?.toLocaleTimeString('es-ES', {
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit'
                    })}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-12">
              <h3 className="text-lg font-heading font-semibold text-foreground">
                Usuario Responsable
              </h3>
              <div className="p-18 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-12">
                  <div className="w-40 h-40 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                      src={movement?.userAvatar}
                      alt={movement?.userAvatarAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-body font-semibold text-foreground">
                      {movement?.userName}
                    </p>
                    <p className="text-xs font-caption text-muted-foreground">
                      {movement?.userRole}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-12">
            <h3 className="text-lg font-heading font-semibold text-foreground">
              Ubicación
            </h3>
            <div className="p-18 bg-muted/50 rounded-lg space-y-12">
              <div className="flex items-start gap-12">
                <Icon name="MapPin" size={18} className="text-primary mt-2" />
                <div className="flex-1">
                  <p className="text-xs font-caption text-muted-foreground mb-4">
                    Ubicación de Origen
                  </p>
                  <p className="text-sm font-body font-medium text-foreground">
                    {movement?.locationFrom}
                  </p>
                </div>
              </div>
              {movement?.locationTo && (
                <>
                  <div className="flex items-center justify-center">
                    <Icon name="ArrowDown" size={20} className="text-muted-foreground" />
                  </div>
                  <div className="flex items-start gap-12">
                    <Icon name="MapPin" size={18} className="text-success mt-2" />
                    <div className="flex-1">
                      <p className="text-xs font-caption text-muted-foreground mb-4">
                        Ubicación de Destino
                      </p>
                      <p className="text-sm font-body font-medium text-foreground">
                        {movement?.locationTo}
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {movement?.notes && (
            <div className="space-y-12">
              <h3 className="text-lg font-heading font-semibold text-foreground">
                Notas Adicionales
              </h3>
              <div className="p-18 bg-muted/50 rounded-lg">
                <p className="text-sm font-body text-foreground whitespace-pre-line">
                  {movement?.notes}
                </p>
              </div>
            </div>
          )}

          <div className="space-y-12">
            <h3 className="text-lg font-heading font-semibold text-foreground">
              Estado de Aprobación
            </h3>
            <div className="p-18 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-12">
                <Icon 
                  name={movement?.approved ? 'CheckCircle2' : 'Clock'} 
                  size={20} 
                  className={movement?.approved ? 'text-success' : 'text-warning'}
                />
                <span className="text-sm font-body font-medium text-foreground">
                  {movement?.approved ? 'Aprobado' : 'Pendiente de Aprobación'}
                </span>
              </div>
              {movement?.approvedBy && (
                <p className="text-xs font-caption text-muted-foreground mt-8">
                  Aprobado por: <span className="font-medium text-foreground">{movement?.approvedBy}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-card border-t border-border p-24 flex flex-col sm:flex-row gap-12 justify-end">
          <Button
            variant="outline"
            iconName="Download"
            iconPosition="left"
            className="w-full sm:w-auto"
          >
            Exportar PDF
          </Button>
          <Button
            variant="default"
            onClick={onClose}
            className="w-full sm:w-auto"
          >
            Cerrar
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MovementDetailsModal;
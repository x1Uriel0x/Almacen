import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const MovementTable = ({ movements, onViewDetails, onSort }) => {
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig?.key === key && sortConfig?.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
    onSort(key, direction);
  };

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

  const getSortIcon = (key) => {
    if (sortConfig?.key !== key) return 'ChevronsUpDown';
    return sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown';
  };

  return (
    <div className="bg-card rounded-lg shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead className="bg-muted">
            <tr>
              <th className="px-18 py-18 text-left">
                <button
                  onClick={() => handleSort('date')}
                  className="flex items-center gap-8 text-sm font-heading font-semibold text-foreground hover:text-primary transition-smooth"
                >
                  Fecha y Hora
                  <Icon name={getSortIcon('date')} size={16} />
                </button>
              </th>
              <th className="px-18 py-18 text-left">
                <button
                  onClick={() => handleSort('product')}
                  className="flex items-center gap-8 text-sm font-heading font-semibold text-foreground hover:text-primary transition-smooth"
                >
                  Producto
                  <Icon name={getSortIcon('product')} size={16} />
                </button>
              </th>
              <th className="px-18 py-18 text-left">
                <button
                  onClick={() => handleSort('type')}
                  className="flex items-center gap-8 text-sm font-heading font-semibold text-foreground hover:text-primary transition-smooth"
                >
                  Tipo
                  <Icon name={getSortIcon('type')} size={16} />
                </button>
              </th>
              <th className="px-18 py-18 text-left">
                <button
                  onClick={() => handleSort('quantity')}
                  className="flex items-center gap-8 text-sm font-heading font-semibold text-foreground hover:text-primary transition-smooth"
                >
                  Cantidad
                  <Icon name={getSortIcon('quantity')} size={16} />
                </button>
              </th>
              <th className="px-18 py-18 text-left">
                <span className="text-sm font-heading font-semibold text-foreground">
                  Usuario
                </span>
              </th>
              <th className="px-18 py-18 text-left">
                <span className="text-sm font-heading font-semibold text-foreground">
                  Ubicación
                </span>
              </th>
              <th className="px-18 py-18 text-center">
                <span className="text-sm font-heading font-semibold text-foreground">
                  Acciones
                </span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {movements?.map((movement) => {
              const typeStyle = getMovementTypeStyle(movement?.type);
              return (
                <tr key={movement?.id} className="hover:bg-muted/50 transition-smooth">
                  <td className="px-18 py-18">
                    <div className="flex flex-col">
                      <span className="text-sm font-body text-foreground">
                        {new Date(movement.date)?.toLocaleDateString('es-ES', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric'
                        })}
                      </span>
                      <span className="text-xs font-caption text-muted-foreground">
                        {new Date(movement.date)?.toLocaleTimeString('es-ES', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                  </td>
                  <td className="px-18 py-18">
                    <div className="flex items-center gap-12">
                      <div className="w-40 h-40 rounded-md overflow-hidden flex-shrink-0">
                        <Image
                          src={movement?.productImage}
                          alt={movement?.productImageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-sm font-body font-medium text-foreground truncate">
                          {movement?.productName}
                        </span>
                        <span className="text-xs font-caption text-muted-foreground">
                          {movement?.productCode}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-18 py-18">
                    <div className={`inline-flex items-center gap-8 px-12 py-6 rounded-md ${typeStyle?.bg}`}>
                      <Icon name={typeStyle?.icon} size={16} className={typeStyle?.text} />
                      <span className={`text-sm font-caption font-medium ${typeStyle?.text} capitalize`}>
                        {movement?.type}
                      </span>
                    </div>
                  </td>
                  <td className="px-18 py-18">
                    <span className="text-sm font-body font-medium text-foreground data-text">
                      {movement?.quantity?.toLocaleString('es-ES')}
                    </span>
                  </td>
                  <td className="px-18 py-18">
                    <div className="flex items-center gap-12">
                      <div className="w-32 h-32 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                          src={movement?.userAvatar}
                          alt={movement?.userAvatarAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-sm font-body text-foreground">
                        {movement?.userName}
                      </span>
                    </div>
                  </td>
                  <td className="px-18 py-18">
                    <div className="flex flex-col">
                      <span className="text-sm font-body text-foreground">
                        {movement?.locationFrom}
                      </span>
                      {movement?.locationTo && (
                        <>
                          <Icon name="ArrowDown" size={12} className="text-muted-foreground my-4" />
                          <span className="text-sm font-body text-foreground">
                            {movement?.locationTo}
                          </span>
                        </>
                      )}
                    </div>
                  </td>
                  <td className="px-18 py-18">
                    <div className="flex items-center justify-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Eye"
                        onClick={() => onViewDetails(movement)}
                      >
                        Ver
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MovementTable;
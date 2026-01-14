import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

import { Checkbox } from '../../../components/ui/Checkbox';

const InventoryTable = ({ 
  products, 
  selectedProducts, 
  onSelectProduct, 
  onSelectAll,
  onSort,
  sortConfig,
  onEdit,
  onViewHistory,
  onAdjustStock
}) => {
  const getStatusBadge = (status) => {
    const badges = {
      in_stock: { bg: 'bg-success/10', text: 'text-success', label: 'En Stock' },
      low_stock: { bg: 'bg-warning/10', text: 'text-warning', label: 'Stock Bajo' },
      out_of_stock: { bg: 'bg-error/10', text: 'text-error', label: 'Sin Stock' },
      overstocked: { bg: 'bg-primary/10', text: 'text-primary', label: 'Exceso' }
    };
    
    const badge = badges?.[status] || badges?.in_stock;
    
    return (
      <span className={`${badge?.bg} ${badge?.text} px-12 py-6 rounded-md text-xs font-caption font-medium whitespace-nowrap`}>
        {badge?.label}
      </span>
    );
  };

  const handleSort = (column) => {
    const direction = sortConfig?.column === column && sortConfig?.direction === 'asc' ? 'desc' : 'asc';
    onSort(column, direction);
  };

  const SortIcon = ({ column }) => {
    if (sortConfig?.column !== column) {
      return <Icon name="ChevronsUpDown" size={14} className="text-muted-foreground" />;
    }
    return (
      <Icon 
        name={sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown'} 
        size={14} 
        className="text-primary"
      />
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted border-b border-border">
            <tr>
              <th className="px-18 py-18 text-left">
                <Checkbox
                  checked={selectedProducts?.length === products?.length && products?.length > 0}
                  onChange={(e) => onSelectAll(e?.target?.checked)}
                  indeterminate={selectedProducts?.length > 0 && selectedProducts?.length < products?.length}
                />
              </th>
              <th 
                className="px-18 py-18 text-left cursor-pointer hover:bg-muted/80 transition-smooth"
                onClick={() => handleSort('code')}
              >
                <div className="flex items-center space-x-8">
                  <span className="text-sm font-heading font-semibold text-foreground">Código</span>
                  <SortIcon column="code" />
                </div>
              </th>
              <th 
                className="px-18 py-18 text-left cursor-pointer hover:bg-muted/80 transition-smooth"
                onClick={() => handleSort('name')}
              >
                <div className="flex items-center space-x-8">
                  <span className="text-sm font-heading font-semibold text-foreground">Producto</span>
                  <SortIcon column="name" />
                </div>
              </th>
              <th className="px-18 py-18 text-left">
                <span className="text-sm font-heading font-semibold text-foreground">Categoría</span>
              </th>
              <th 
                className="px-18 py-18 text-right cursor-pointer hover:bg-muted/80 transition-smooth"
                onClick={() => handleSort('stock')}
              >
                <div className="flex items-center justify-end space-x-8">
                  <span className="text-sm font-heading font-semibold text-foreground">Stock Actual</span>
                  <SortIcon column="stock" />
                </div>
              </th>
              <th className="px-18 py-18 text-left">
                <span className="text-sm font-heading font-semibold text-foreground">Ubicación</span>
              </th>
              <th 
                className="px-18 py-18 text-left cursor-pointer hover:bg-muted/80 transition-smooth"
                onClick={() => handleSort('lastMovement')}
              >
                <div className="flex items-center space-x-8">
                  <span className="text-sm font-heading font-semibold text-foreground">Último Movimiento</span>
                  <SortIcon column="lastMovement" />
                </div>
              </th>
              <th className="px-18 py-18 text-center">
                <span className="text-sm font-heading font-semibold text-foreground">Estado</span>
              </th>
              <th className="px-18 py-18 text-center">
                <span className="text-sm font-heading font-semibold text-foreground">Acciones</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {products?.map((product) => (
              <tr 
                key={product?.id}
                className="border-b border-border hover:bg-muted/50 transition-smooth"
              >
                <td className="px-18 py-18">
                  <Checkbox
                    checked={selectedProducts?.includes(product?.id)}
                    onChange={(e) => onSelectProduct(product?.id, e?.target?.checked)}
                  />
                </td>
                <td className="px-18 py-18">
                  <span className="text-sm font-body text-foreground data-text">{product?.code}</span>
                </td>
                <td className="px-18 py-18">
                  <span className="text-sm font-body font-medium text-foreground">{product?.name}</span>
                </td>
                <td className="px-18 py-18">
                  <span className="text-sm font-body text-muted-foreground">{product?.category}</span>
                </td>
                <td className="px-18 py-18 text-right">
                  <span className="text-sm font-body font-medium text-foreground data-text">
                    {product?.stock?.toLocaleString('es-ES')}
                  </span>
                </td>
                <td className="px-18 py-18">
                  <div className="flex items-center space-x-6">
                    <Icon name="MapPin" size={14} className="text-muted-foreground" />
                    <span className="text-sm font-body text-foreground">{product?.location}</span>
                  </div>
                </td>
                <td className="px-18 py-18">
                  <span className="text-sm font-caption text-muted-foreground">
                    {new Date(product.lastMovement)?.toLocaleDateString('es-ES', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric'
                    })}
                  </span>
                </td>
                <td className="px-18 py-18 text-center">
                  {getStatusBadge(product?.status)}
                </td>
                <td className="px-18 py-18">
                  <div className="flex items-center justify-center space-x-8">
                    <button
                      onClick={() => onEdit(product)}
                      className="p-8 rounded-md hover:bg-muted transition-smooth"
                      aria-label="Editar producto"
                    >
                      <Icon name="Edit" size={16} className="text-primary" />
                    </button>
                    <button
                      onClick={() => onViewHistory(product)}
                      className="p-8 rounded-md hover:bg-muted transition-smooth"
                      aria-label="Ver historial"
                    >
                      <Icon name="History" size={16} className="text-foreground" />
                    </button>
                    <button
                      onClick={() => onAdjustStock(product)}
                      className="p-8 rounded-md hover:bg-muted transition-smooth"
                      aria-label="Ajustar stock"
                    >
                      <Icon name="Settings" size={16} className="text-accent" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryTable;
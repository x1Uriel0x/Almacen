import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const BulkActionsBar = ({ 
  selectedCount, 
  onBulkAdjust, 
  onBulkTransfer, 
  onBulkExport,
  onClearSelection 
}) => {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-24 left-1/2 transform -translate-x-1/2 z-dropdown">
      <div className="bg-card border border-border rounded-lg shadow-xl p-18 md:p-24">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-18">
          <div className="flex items-center space-x-12">
            <div className="flex items-center justify-center w-[40px] h-[40px] bg-primary/10 rounded-full">
              <Icon name="CheckSquare" size={20} color="var(--color-primary)" />
            </div>
            <div>
              <p className="text-sm font-body font-medium text-foreground">
                {selectedCount} {selectedCount === 1 ? 'producto seleccionado' : 'productos seleccionados'}
              </p>
              <button
                onClick={onClearSelection}
                className="text-xs font-caption text-primary hover:underline"
              >
                Limpiar selección
              </button>
            </div>
          </div>

          <div className="flex items-center gap-8 w-full md:w-auto">
            <Button
              variant="outline"
              size="sm"
              iconName="Settings"
              iconPosition="left"
              onClick={onBulkAdjust}
              fullWidth
            >
              Ajustar Stock
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="Move"
              iconPosition="left"
              onClick={onBulkTransfer}
              fullWidth
            >
              Transferir
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="Download"
              iconPosition="left"
              onClick={onBulkExport}
              fullWidth
            >
              Exportar
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkActionsBar;
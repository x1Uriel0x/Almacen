import React from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';


const FilterToolbar = ({ 
  filters, 
  onFilterChange, 
  onSearch, 
  onClearFilters,
  onScanBarcode 
}) => {
  const categoryOptions = [
    { value: 'all', label: 'Todas las Categorías' },
    { value: 'electronics', label: 'Electrónica' },
    { value: 'furniture', label: 'Muebles' },
    { value: 'clothing', label: 'Ropa' },
    { value: 'food', label: 'Alimentos' },
    { value: 'tools', label: 'Herramientas' }
  ];

  const locationOptions = [
    { value: 'all', label: 'Todas las Ubicaciones' },
    { value: 'A1', label: 'Zona A1' },
    { value: 'A2', label: 'Zona A2' },
    { value: 'B1', label: 'Zona B1' },
    { value: 'B2', label: 'Zona B2' },
    { value: 'C1', label: 'Zona C1' }
  ];

  const statusOptions = [
    { value: 'all', label: 'Todos los Estados' },
    { value: 'in_stock', label: 'En Stock' },
    { value: 'low_stock', label: 'Stock Bajo' },
    { value: 'out_of_stock', label: 'Sin Stock' },
    { value: 'overstocked', label: 'Exceso de Stock' }
  ];

  return (
    <div className="bg-gradient-to-br from-card to-muted/20 border-2 border-border rounded-xl p-24 md:p-28 mb-28 shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-20">
        <Select
          label="Categoría"
          options={categoryOptions}
          value={filters?.category}
          onChange={(value) => onFilterChange('category', value)}
          className="w-full"
        />
        
        <Select
          label="Ubicación"
          options={locationOptions}
          value={filters?.location}
          onChange={(value) => onFilterChange('location', value)}
          className="w-full"
        />
        
        <Select
          label="Estado de Stock"
          options={statusOptions}
          value={filters?.status}
          onChange={(value) => onFilterChange('status', value)}
          className="w-full"
        />

        <div className="flex flex-col justify-end">
          <Button
            variant="outline"
            iconName="ScanBarcode"
            iconPosition="left"
            onClick={onScanBarcode}
            fullWidth
            className="shadow-md hover:shadow-lg"
          >
            Escanear Código
          </Button>
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-16">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Buscar por nombre, código o código de barras..."
            value={filters?.search}
            onChange={(e) => onSearch(e?.target?.value)}
            className="shadow-sm"
          />
        </div>
        
        <Button
          variant="ghost"
          iconName="X"
          iconPosition="left"
          onClick={onClearFilters}
          className="hover:bg-error/10 hover:text-error hover:border-error/30"
        >
          Limpiar Filtros
        </Button>
      </div>
    </div>
  );
};

export default FilterToolbar;
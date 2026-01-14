import React from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const FilterPanel = ({ 
  dateRange, 
  setDateRange, 
  category, 
  setCategory, 
  comparison, 
  setComparison,
  onApplyFilters,
  onResetFilters 
}) => {
  const dateRangeOptions = [
    { value: '7days', label: 'Últimos 7 días' },
    { value: '30days', label: 'Últimos 30 días' },
    { value: '90days', label: 'Últimos 90 días' },
    { value: '6months', label: 'Últimos 6 meses' },
    { value: '1year', label: 'Último año' },
    { value: 'custom', label: 'Personalizado' }
  ];

  const categoryOptions = [
    { value: 'all', label: 'Todas las categorías' },
    { value: 'electronics', label: 'Electrónica' },
    { value: 'furniture', label: 'Muebles' },
    { value: 'clothing', label: 'Ropa' },
    { value: 'food', label: 'Alimentos' },
    { value: 'tools', label: 'Herramientas' },
    { value: 'automotive', label: 'Automotriz' }
  ];

  const comparisonOptions = [
    { value: 'none', label: 'Sin comparación' },
    { value: 'previous', label: 'Período anterior' },
    { value: 'lastyear', label: 'Año pasado' },
    { value: 'custom', label: 'Personalizado' }
  ];

  return (
    <div className="bg-card rounded-lg p-18 md:p-24 lg:p-28 shadow-md border border-border">
      <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-18">
        Filtros de Análisis
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-18 mb-18">
        <Select
          label="Rango de Fechas"
          options={dateRangeOptions}
          value={dateRange}
          onChange={setDateRange}
        />
        <Select
          label="Categoría"
          options={categoryOptions}
          value={category}
          onChange={setCategory}
        />
        <Select
          label="Comparación"
          options={comparisonOptions}
          value={comparison}
          onChange={setComparison}
        />
      </div>
      <div className="flex flex-col sm:flex-row gap-12">
        <Button 
          variant="default" 
          iconName="Filter" 
          iconPosition="left"
          onClick={onApplyFilters}
          fullWidth
          className="sm:flex-1"
        >
          Aplicar Filtros
        </Button>
        <Button 
          variant="outline" 
          iconName="RotateCcw" 
          iconPosition="left"
          onClick={onResetFilters}
          fullWidth
          className="sm:flex-1"
        >
          Restablecer
        </Button>
      </div>
    </div>
  );
};

export default FilterPanel;
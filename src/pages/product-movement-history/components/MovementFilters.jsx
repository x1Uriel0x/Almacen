import React, { useState } from 'react';

import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const MovementFilters = ({ onFilterChange, onExport }) => {
  const [filters, setFilters] = useState({
    dateFrom: '',
    dateTo: '',
    movementType: '',
    user: '',
    productSearch: ''
  });

  const movementTypeOptions = [
    { value: '', label: 'Todos los tipos' },
    { value: 'entrada', label: 'Entrada' },
    { value: 'salida', label: 'Salida' },
    { value: 'ajuste', label: 'Ajuste' },
    { value: 'transferencia', label: 'Transferencia' }
  ];

  const userOptions = [
    { value: '', label: 'Todos los usuarios' },
    { value: 'user1', label: 'Carlos Rodríguez' },
    { value: 'user2', label: 'María González' },
    { value: 'user3', label: 'Juan Martínez' },
    { value: 'user4', label: 'Ana López' }
  ];

  const handleFilterChange = (field, value) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    const resetFilters = {
      dateFrom: '',
      dateTo: '',
      movementType: '',
      user: '',
      productSearch: ''
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  return (
    <div className="bg-card rounded-lg shadow-md p-18 md:p-24 lg:p-32 mb-24">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-24">
        <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-12 lg:mb-0">
          Filtros de Búsqueda
        </h2>
        <div className="flex flex-col sm:flex-row gap-12">
          <Button
            variant="outline"
            iconName="RotateCcw"
            iconPosition="left"
            onClick={handleReset}
            className="w-full sm:w-auto"
          >
            Restablecer
          </Button>
          <Button
            variant="default"
            iconName="Download"
            iconPosition="left"
            onClick={onExport}
            className="w-full sm:w-auto"
          >
            Exportar
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-18 md:gap-24">
        <Input
          type="date"
          label="Fecha Desde"
          value={filters?.dateFrom}
          onChange={(e) => handleFilterChange('dateFrom', e?.target?.value)}
          className="w-full"
        />

        <Input
          type="date"
          label="Fecha Hasta"
          value={filters?.dateTo}
          onChange={(e) => handleFilterChange('dateTo', e?.target?.value)}
          className="w-full"
        />

        <Select
          label="Tipo de Movimiento"
          options={movementTypeOptions}
          value={filters?.movementType}
          onChange={(value) => handleFilterChange('movementType', value)}
        />

        <Select
          label="Usuario Responsable"
          options={userOptions}
          value={filters?.user}
          onChange={(value) => handleFilterChange('user', value)}
          searchable
        />

        <div className="md:col-span-2 lg:col-span-2">
          <Input
            type="search"
            label="Buscar Producto"
            placeholder="Nombre, código o categoría..."
            value={filters?.productSearch}
            onChange={(e) => handleFilterChange('productSearch', e?.target?.value)}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default MovementFilters;
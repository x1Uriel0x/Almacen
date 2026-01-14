import React from 'react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ExportPanel = ({ 
  exportFormat, 
  setExportFormat, 
  onExport,
  isExporting 
}) => {
  const formatOptions = [
    { value: 'pdf', label: 'PDF' },
    { value: 'excel', label: 'Excel (XLSX)' },
    { value: 'csv', label: 'CSV' },
    { value: 'json', label: 'JSON' }
  ];

  return (
    <div className="bg-card rounded-lg p-18 md:p-24 lg:p-28 shadow-md border border-border">
      <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-18">
        Exportar Informes
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-18">
        <Select
          label="Formato de Exportación"
          options={formatOptions}
          value={exportFormat}
          onChange={setExportFormat}
        />
        <div className="flex items-end">
          <Button 
            variant="default" 
            iconName="Download" 
            iconPosition="left"
            onClick={onExport}
            loading={isExporting}
            fullWidth
          >
            Exportar Informe
          </Button>
        </div>
      </div>
      <div className="mt-18 p-12 bg-muted/50 rounded-md">
        <p className="text-sm font-caption text-muted-foreground">
          El informe incluirá todos los datos filtrados y gráficos actuales con formato español y valores en euros (€).
        </p>
      </div>
    </div>
  );
};

export default ExportPanel;

import React, { useState } from 'react';
import TabNavigation from '../../components/ui/TabNavigation';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import NotificationBanner from '../../components/ui/NotificationBanner';
import UserContextMenu from '../../components/ui/UserContextMenu';
import KPICard from './components/KPICard';
import ChartCard from './components/ChartCard';
import FilterPanel from './components/FilterPanel';
import OutboundTrendsChart from './components/OutboundTrendsChart';
import CategoryPerformanceChart from './components/CategoryPerformanceChart';
import InventoryValueChart from './components/InventoryValueChart';
import PredictiveAnalyticsPanel from './components/PredictiveAnalyticsPanel';
import ExportPanel from './components/ExportPanel';
import TopProductsTable from './components/TopProductsTable';
import Button from '../../components/ui/Button';

const AnalyticsDashboard = () => {
  const [dateRange, setDateRange] = useState('30days');
  const [category, setCategory] = useState('all');
  const [comparison, setComparison] = useState('previous');
  const [exportFormat, setExportFormat] = useState('pdf');
  const [isExporting, setIsExporting] = useState(false);

  const notifications = [
    {
      id: 1,
      severity: 'warning',
      title: 'Alerta de Stock Bajo',
      message: 'Se han detectado 12 productos con niveles de inventario críticos que requieren reabastecimiento inmediato.',
      timestamp: new Date('2026-01-07T14:30:00')
    }
  ];

  const kpiData = [
    {
      title: 'Rotación de Inventario',
      value: '8,5',
      change: '+12,3%',
      changeType: 'positive',
      icon: 'RefreshCw',
      iconColor: 'var(--color-primary)'
    },
    {
      title: 'Precisión de Stock',
      value: '97,8%',
      change: '+2,1%',
      changeType: 'positive',
      icon: 'Target',
      iconColor: 'var(--color-success)'
    },
    {
      title: 'Velocidad de Movimiento',
      value: '1.847',
      change: '+8,7%',
      changeType: 'positive',
      icon: 'Zap',
      iconColor: 'var(--color-accent)'
    },
    {
      title: 'Valor Total Inventario',
      value: '€2,4M',
      change: '-3,2%',
      changeType: 'negative',
      icon: 'Euro',
      iconColor: 'var(--color-warning)'
    }
  ];

  const outboundTrendsData = [
    { month: 'Jul 2025', salidas: 1240, entradas: 980 },
    { month: 'Ago 2025', salidas: 1580, entradas: 1120 },
    { month: 'Sep 2025', salidas: 1320, entradas: 1450 },
    { month: 'Oct 2025', salidas: 1890, entradas: 1680 },
    { month: 'Nov 2025', salidas: 2140, entradas: 1920 },
    { month: 'Dic 2025', salidas: 2680, entradas: 2340 },
    { month: 'Ene 2026', salidas: 1847, entradas: 1560 }
  ];

  const categoryPerformanceData = [
    { category: 'Electrónica', movimientos: 3240 },
    { category: 'Muebles', movimientos: 2180 },
    { category: 'Ropa', movimientos: 2890 },
    { category: 'Alimentos', movimientos: 4120 },
    { category: 'Herramientas', movimientos: 1560 },
    { category: 'Automotriz', movimientos: 1980 }
  ];

  const inventoryValueData = [
    { name: 'Electrónica', value: 680000, percentage: 28.3 },
    { name: 'Muebles', value: 520000, percentage: 21.7 },
    { name: 'Ropa', value: 380000, percentage: 15.8 },
    { name: 'Alimentos', value: 290000, percentage: 12.1 },
    { name: 'Herramientas', value: 340000, percentage: 14.2 },
    { name: 'Automotriz', value: 190000, percentage: 7.9 }
  ];

  const predictiveData = [
    {
      id: 1,
      product: 'Laptop Dell XPS 15',
      message: 'Stock crítico detectado. Se recomienda realizar pedido urgente para evitar ruptura de stock.',
      currentStock: 8,
      recommendedStock: 45,
      daysRemaining: 3,
      severity: 'high'
    },
    {
      id: 2,
      product: 'Silla Oficina Ergonómica',
      message: 'Nivel de stock bajo. Considere realizar pedido en los próximos 7 días.',
      currentStock: 22,
      recommendedStock: 60,
      daysRemaining: 12,
      severity: 'medium'
    },
    {
      id: 3,
      product: 'Smartphone Samsung Galaxy',
      message: 'Stock óptimo. No se requiere acción inmediata.',
      currentStock: 156,
      recommendedStock: 120,
      daysRemaining: 45,
      severity: 'low'
    }
  ];

  const topProductsData = [
    {
      id: 1,
      name: 'Laptop HP ProBook 450',
      sku: 'LAP-HP-450-2024',
      category: 'Electrónica',
      movements: 487,
      trend: 15.3
    },
    {
      id: 2,
      name: 'Mesa Escritorio Moderna',
      sku: 'MUE-ESC-MOD-001',
      category: 'Muebles',
      movements: 423,
      trend: 8.7
    },
    {
      id: 3,
      name: 'Camiseta Deportiva Nike',
      sku: 'ROP-CAM-NIK-XL',
      category: 'Ropa',
      movements: 398,
      trend: -3.2
    },
    {
      id: 4,
      name: 'Aceite Motor Castrol 5W30',
      sku: 'AUT-ACE-CAS-5W30',
      category: 'Automotriz',
      movements: 367,
      trend: 12.1
    },
    {
      id: 5,
      name: 'Taladro Inalámbrico Bosch',
      sku: 'HER-TAL-BOS-18V',
      category: 'Herramientas',
      movements: 342,
      trend: 6.5
    }
  ];

  const handleApplyFilters = () => {
    console.log('Aplicando filtros:', { dateRange, category, comparison });
  };

  const handleResetFilters = () => {
    setDateRange('30days');
    setCategory('all');
    setComparison('previous');
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      console.log('Exportando informe en formato:', exportFormat);
      setIsExporting(false);
    }, 2000);
  };

  const handleLogout = () => {
    console.log('Cerrando sesión...');
  };

  return (
  <div className="min-h-screen bg-background">
    <TabNavigation />
    <BreadcrumbTrail />
    <NotificationBanner
      notifications={notifications}
      autoHideDuration={10000}
    />

    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-12 gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-heading font-semibold text-foreground mb-3">
            Panel de Análisis
          </h1>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl">
            Análisis completo de inventario y tendencias de movimiento
          </p>
        </div>

        <UserContextMenu
          userName="Carlos Rodríguez"
          userRole="Gerente de Almacén"
          onLogout={handleLogout}
        />
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {kpiData?.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      {/* FILTER PANEL */}
      <div className="mb-12">
        <FilterPanel
          dateRange={dateRange}
          setDateRange={setDateRange}
          category={category}
          setCategory={setCategory}
          comparison={comparison}
          setComparison={setComparison}
          onApplyFilters={handleApplyFilters}
          onResetFilters={handleResetFilters}
        />
      </div>

      {/* MAIN CHART + PREDICTIVE PANEL */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2">
          <ChartCard
            title="Tendencias de Movimiento"
            subtitle="Comparación de entradas y salidas mensuales"
            actions={
              <div className="flex gap-2">
                <Button variant="outline" size="sm" iconName="Download">
                  Descargar
                </Button>
                <Button variant="ghost" size="sm" iconName="MoreVertical" />
              </div>
            }
          >
            <OutboundTrendsChart data={outboundTrendsData} />
          </ChartCard>
        </div>

        <PredictiveAnalyticsPanel predictions={predictiveData} />
      </div>

      {/* SECONDARY CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <ChartCard
          title="Rendimiento por Categoría"
          subtitle="Movimientos totales por categoría de producto"
        >
          <CategoryPerformanceChart data={categoryPerformanceData} />
        </ChartCard>

        <ChartCard
          title="Distribución de Valor de Inventario"
          subtitle="Valor total por categoría en euros"
        >
          <InventoryValueChart data={inventoryValueData} />
        </ChartCard>
      </div>

      {/* TOP PRODUCTS */}
      <div className="mb-12">
        <TopProductsTable products={topProductsData} />
      </div>

      {/* EXPORT PANEL */}
      <ExportPanel
        exportFormat={exportFormat}
        setExportFormat={setExportFormat}
        onExport={handleExport}
        isExporting={isExporting}
      />

    </div>
  </div>
);
};

export default AnalyticsDashboard;
  
import React, { useState, useEffect } from 'react';
import TabNavigation from '../../components/ui/TabNavigation';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import NotificationBanner from '../../components/ui/NotificationBanner';
import UserContextMenu from '../../components/ui/UserContextMenu';
import InventoryStatsCard from './components/InventoryStatsCard';
import FilterToolbar from './components/FilterToolbar';
import InventoryTable from './components/InventoryTable';
import InventoryMobileCard from './components/InventoryMobileCard';
import BulkActionsBar from './components/BulkActionsBar';
import LowStockAlerts from './components/LowStockAlerts';
import PaginationControls from './components/PaginationControls';
import AddProductModal from './components/AddProductModal';
import Button from '../../components/ui/Button';


const InventoryManagement = () => {
  const [filters, setFilters] = useState({
    category: 'all',
    location: 'all',
    status: 'all',
    search: ''
  });

  const [sortConfig, setSortConfig] = useState({
    column: 'name',
    direction: 'asc'
  });

  const [selectedProducts, setSelectedProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const mockProducts = [
    {
      id: 1,
      code: "ELEC-001",
      name: "Laptop Dell XPS 15",
      category: "Electrónica",
      stock: 45,
      location: "A1",
      lastMovement: "2026-01-05T14:30:00",
      status: "in_stock",
      minStock: 20
    },
    {
      id: 2,
      code: "FURN-023",
      name: "Silla Ergonómica Premium",
      category: "Muebles",
      stock: 8,
      location: "B2",
      lastMovement: "2026-01-04T09:15:00",
      status: "low_stock",
      minStock: 15
    },
    {
      id: 3,
      code: "CLOT-156",
      name: "Camiseta Deportiva Nike",
      category: "Ropa",
      stock: 0,
      location: "C1",
      lastMovement: "2025-12-28T16:45:00",
      status: "out_of_stock",
      minStock: 50
    },
    {
      id: 4,
      code: "FOOD-089",
      name: "Café Orgánico Premium 1kg",
      category: "Alimentos",
      stock: 234,
      location: "A2",
      lastMovement: "2026-01-07T11:20:00",
      status: "in_stock",
      minStock: 100
    },
    {
      id: 5,
      code: "TOOL-045",
      name: "Taladro Inalámbrico Bosch",
      category: "Herramientas",
      stock: 156,
      location: "B1",
      lastMovement: "2026-01-06T13:50:00",
      status: "overstocked",
      minStock: 30
    },
    {
      id: 6,
      code: "ELEC-078",
      name: "Monitor Samsung 27 pulgadas",
      category: "Electrónica",
      stock: 12,
      location: "A1",
      lastMovement: "2026-01-03T10:30:00",
      status: "low_stock",
      minStock: 25
    },
    {
      id: 7,
      code: "FURN-067",
      name: "Escritorio Ajustable Eléctrico",
      category: "Muebles",
      stock: 67,
      location: "B2",
      lastMovement: "2026-01-07T08:15:00",
      status: "in_stock",
      minStock: 20
    },
    {
      id: 8,
      code: "CLOT-234",
      name: "Zapatillas Running Adidas",
      category: "Ropa",
      stock: 89,
      location: "C1",
      lastMovement: "2026-01-05T15:40:00",
      status: "in_stock",
      minStock: 40
    },
    {
      id: 9,
      code: "FOOD-123",
      name: "Aceite de Oliva Extra Virgen 5L",
      category: "Alimentos",
      stock: 5,
      location: "A2",
      lastMovement: "2026-01-02T12:00:00",
      status: "low_stock",
      minStock: 30
    },
    {
      id: 10,
      code: "TOOL-098",
      name: "Sierra Circular Makita",
      category: "Herramientas",
      stock: 43,
      location: "B1",
      lastMovement: "2026-01-06T14:25:00",
      status: "in_stock",
      minStock: 15
    },
    {
      id: 11,
      code: "ELEC-145",
      name: "Teclado Mecánico Logitech",
      category: "Electrónica",
      stock: 78,
      location: "A1",
      lastMovement: "2026-01-07T09:30:00",
      status: "in_stock",
      minStock: 30
    },
    {
      id: 12,
      code: "FURN-189",
      name: "Lámpara LED de Escritorio",
      category: "Muebles",
      stock: 0,
      location: "B2",
      lastMovement: "2025-12-30T16:00:00",
      status: "out_of_stock",
      minStock: 25
    }
  ];

  const notifications = [
    {
      id: 1,
      severity: 'warning',
      title: 'Alertas de Stock Bajo',
      message: 'Hay 4 productos con niveles de stock por debajo del mínimo recomendado. Se requiere acción inmediata.',
      timestamp: new Date('2026-01-07T15:30:00')
    }
  ];

  const lowStockAlerts = mockProducts?.filter(p => p?.status === 'low_stock' || p?.status === 'out_of_stock')?.map(p => ({
      id: p?.id,
      productName: p?.name,
      productCode: p?.code,
      currentStock: p?.stock,
      minStock: p?.minStock,
      location: p?.location
    }));

  const filterProducts = (products) => {
    return products?.filter(product => {
      const matchesCategory = filters?.category === 'all' || product?.category === filters?.category;
      const matchesLocation = filters?.location === 'all' || product?.location === filters?.location;
      const matchesStatus = filters?.status === 'all' || product?.status === filters?.status;
      const matchesSearch = filters?.search === '' || 
        product?.name?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
        product?.code?.toLowerCase()?.includes(filters?.search?.toLowerCase());

      return matchesCategory && matchesLocation && matchesStatus && matchesSearch;
    });
  };

  const sortProducts = (products) => {
    return [...products]?.sort((a, b) => {
      let aValue = a?.[sortConfig?.column];
      let bValue = b?.[sortConfig?.column];

      if (sortConfig?.column === 'lastMovement') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      if (aValue < bValue) return sortConfig?.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig?.direction === 'asc' ? 1 : -1;
      return 0;
    });
  };

  const filteredProducts = filterProducts(mockProducts);
  const sortedProducts = sortProducts(filteredProducts);
  const totalPages = Math.ceil(sortedProducts?.length / itemsPerPage);
  const paginatedProducts = sortedProducts?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const stats = {
    totalProducts: mockProducts?.length,
    totalStock: mockProducts?.reduce((sum, p) => sum + p?.stock, 0),
    lowStockCount: mockProducts?.filter(p => p?.status === 'low_stock')?.length,
    outOfStockCount: mockProducts?.filter(p => p?.status === 'out_of_stock')?.length
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleSearch = (value) => {
    setFilters(prev => ({ ...prev, search: value }));
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters({
      category: 'all',
      location: 'all',
      status: 'all',
      search: ''
    });
    setCurrentPage(1);
  };

  const handleSort = (column, direction) => {
    setSortConfig({ column, direction });
  };

  const handleSelectProduct = (id, checked) => {
    if (checked) {
      setSelectedProducts(prev => [...prev, id]);
    } else {
      setSelectedProducts(prev => prev?.filter(pid => pid !== id));
    }
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedProducts(paginatedProducts?.map(p => p?.id));
    } else {
      setSelectedProducts([]);
    }
  };

  const handleScanBarcode = () => {
    alert('Funcionalidad de escaneo de código de barras activada.\n\nEn producción, esto abriría la cámara del dispositivo para escanear códigos de barras.');
  };

  const handleEdit = (product) => {
    alert(`Editar producto: ${product?.name}\n\nEsta acción abriría un formulario de edición con los detalles del producto.`);
  };

  const handleViewHistory = (product) => {
    alert(`Ver historial de: ${product?.name}\n\nEsta acción mostraría el historial completo de movimientos del producto.`);
  };

  const handleAdjustStock = (product) => {
    alert(`Ajustar stock de: ${product?.name}\nStock actual: ${product?.stock}\n\nEsta acción abriría un formulario para ajustar el nivel de stock.`);
  };

  const handleBulkAdjust = () => {
    alert(`Ajuste masivo de stock\n\nProductos seleccionados: ${selectedProducts?.length}\n\nEsta acción abriría un formulario para ajustar el stock de múltiples productos simultáneamente.`);
  };

  const handleBulkTransfer = () => {
    alert(`Transferencia masiva de ubicación\n\nProductos seleccionados: ${selectedProducts?.length}\n\nEsta acción abriría un formulario para transferir múltiples productos a una nueva ubicación.`);
  };

  const handleBulkExport = () => {
    alert(`Exportar datos\n\nProductos seleccionados: ${selectedProducts?.length}\n\nEsta acción generaría un archivo CSV o Excel con los datos de los productos seleccionados.`);
  };

  const handleViewProduct = (alert) => {
    const product = mockProducts?.find(p => p?.id === alert?.id);
    if (product) {
      handleEdit(product);
    }
  };

  const handleReorder = (alert) => {
    alert(`Reordenar producto: ${alert?.productName}\n\nStock actual: ${alert?.currentStock}\nStock mínimo: ${alert?.minStock}\n\nEsta acción iniciaría el proceso de reorden del producto.`);
  };

  const handleLogout = () => {
    alert('Cerrando sesión...\n\nEsta acción cerraría la sesión del usuario y redirigiría a la página de inicio de sesión.');
  };

  return (
    <div className="min-h-screen bg-background">
      <TabNavigation />
      <div className="fixed top-[60px] right-24 z-dropdown">
        <UserContextMenu
          userName="Carlos Rodríguez"
          userRole="Administrador de Almacén"
          onLogout={handleLogout}
        />
      </div>
      <BreadcrumbTrail />
      <NotificationBanner notifications={notifications} autoHideDuration={10000} />
      <main className="max-w-screen-2xl mx-auto px-24 py-24">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-24 gap-18">
          <div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-foreground mb-8">
              Gestión de Inventario
            </h1>
            <p className="text-sm md:text-base font-body text-muted-foreground">
              Monitoreo y control de stock en tiempo real
            </p>
          </div>
          <Button
            variant="default"
            size="lg"
            iconName="Plus"
            iconPosition="left"
            onClick={() => setIsAddModalOpen(true)}
          >
            Agregar Producto
           </Button>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-18 md:gap-24 mb-24">
          <InventoryStatsCard
            icon="Package"
            label="Total de Productos"
            value={stats?.totalProducts?.toLocaleString('es-ES')}
            variant="primary"
            trend={null}
            trendValue={null}
          />
          <InventoryStatsCard
            icon="Layers"
            label="Stock Total"
            value={stats?.totalStock?.toLocaleString('es-ES')}
            trend="up"
            trendValue={null}
            variant="success"
          />
          <InventoryStatsCard
            icon="AlertTriangle"
            label="Stock Bajo"
            value={stats?.lowStockCount?.toLocaleString('es-ES')}
            variant="warning"
            trend={null}
            trendValue={null}
          />
          <InventoryStatsCard
            icon="XCircle"
            label="Sin Stock"
            value={stats?.outOfStockCount?.toLocaleString('es-ES')}
            variant="error"
            trend={null}
            trendValue={null}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-24 mb-24">
          <div className="lg:col-span-2">
            <FilterToolbar
              filters={filters}
              onFilterChange={handleFilterChange}
              onSearch={handleSearch}
              onClearFilters={handleClearFilters}
              onScanBarcode={handleScanBarcode}
            />

            {isMobile ? (
              <div>
                {paginatedProducts?.map(product => (
                  <InventoryMobileCard
                    key={product?.id}
                    product={product}
                    isSelected={selectedProducts?.includes(product?.id)}
                    onSelect={handleSelectProduct}
                    onEdit={handleEdit}
                    onViewHistory={handleViewHistory}
                    onAdjustStock={handleAdjustStock}
                  />
                ))}
              </div>
            ) : (
              <InventoryTable
                products={paginatedProducts}
                selectedProducts={selectedProducts}
                onSelectProduct={handleSelectProduct}
                onSelectAll={handleSelectAll}
                onSort={handleSort}
                sortConfig={sortConfig}
                onEdit={handleEdit}
                onViewHistory={handleViewHistory}
                onAdjustStock={handleAdjustStock}
              />
            )}

            <div className="mt-24">
              <PaginationControls
                currentPage={currentPage}
                totalPages={totalPages}
                itemsPerPage={itemsPerPage}
                totalItems={sortedProducts?.length}
                onPageChange={setCurrentPage}
                onItemsPerPageChange={(value) => {
                  setItemsPerPage(value);
                  setCurrentPage(1);
                }}
              />
            </div>
          </div>

          <div className="lg:col-span-1">
            <LowStockAlerts
              alerts={lowStockAlerts}
              onViewProduct={handleViewProduct}
              onReorder={handleReorder}
            />
          </div>
        </div>

        <BulkActionsBar
          selectedCount={selectedProducts?.length}
          onBulkAdjust={handleBulkAdjust}
          onBulkTransfer={handleBulkTransfer}
          onBulkExport={handleBulkExport}
          onClearSelection={() => setSelectedProducts([])}
        />
      </main>
    </div>
  );
};

export default InventoryManagement;

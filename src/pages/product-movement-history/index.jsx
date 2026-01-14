import React, { useState, useEffect } from 'react';
import TabNavigation from '../../components/ui/TabNavigation';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import NotificationBanner from '../../components/ui/NotificationBanner';
import UserContextMenu from '../../components/ui/UserContextMenu';
import MovementFilters from './components/MovementFilters';
import MovementSummary from './components/MovementSummary';
import MovementTable from './components/MovementTable';
import MovementTimeline from './components/MovementTimeline';
import MovementChart from './components/MovementChart';
import MovementDetailsModal from './components/MovementDetailsModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ProductMovementHistory = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [selectedMovement, setSelectedMovement] = useState(null);
  const [filteredMovements, setFilteredMovements] = useState([]);
  const [notifications, setNotifications] = useState([
  {
    id: 1,
    severity: 'info',
    title: 'Sistema Actualizado',
    message: 'El historial de movimientos se ha sincronizado correctamente con los últimos datos del almacén.',
    timestamp: new Date(Date.now() - 1800000)
  }]
  );

  const mockStatistics = {
    totalMovements: 1847,
    movementsTrend: 12.5,
    totalEntries: 956,
    entriesTrend: 8.3,
    totalExits: 823,
    exitsTrend: -5.2,
    discrepancies: 68,
    discrepanciesTrend: -15.7
  };

  const mockMovements = [
  {
    id: "TRX-2026-001",
    transactionId: "TRX-2026-001",
    date: new Date('2026-01-07T14:30:00'),
    productName: "Laptop Dell XPS 15",
    productCode: "LAP-DELL-XPS15-001",
    productImage: "https://img.rocket.new/generatedImages/rocket_gen_img_19f86af42-1767739619928.png",
    productImageAlt: "Laptop Dell XPS 15 plateada con pantalla de alta resolución sobre escritorio moderno con iluminación profesional",
    type: "entrada",
    quantity: 25,
    userName: "Carlos Rodríguez",
    userRole: "Supervisor de Almacén",
    userAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_103972665-1763296698542.png",
    userAvatarAlt: "Retrato profesional de hombre hispano con cabello negro corto vistiendo traje azul marino y camisa blanca",
    locationFrom: "Zona A - Estante 12",
    locationTo: null,
    approved: true,
    approvedBy: "María González",
    notes: "Recepción de pedido mensual. Productos verificados y en perfecto estado. Documentación completa adjunta."
  },
  {
    id: "TRX-2026-002",
    transactionId: "TRX-2026-002",
    date: new Date('2026-01-07T13:15:00'),
    productName: "Monitor Samsung 27\" 4K",
    productCode: "MON-SAM-27-4K-002",
    productImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1f3bbb6b6-1766213764320.png",
    productImageAlt: "Monitor Samsung de 27 pulgadas con resolución 4K mostrando interfaz colorida en escritorio minimalista blanco",
    type: "salida",
    quantity: 15,
    userName: "María González",
    userRole: "Coordinadora de Inventario",
    userAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_12aaa9cc3-1763297276826.png",
    userAvatarAlt: "Retrato profesional de mujer hispana con cabello castaño largo vistiendo blazer gris y blusa blanca",
    locationFrom: "Zona B - Estante 08",
    locationTo: "Departamento de IT - Piso 3",
    approved: true,
    approvedBy: "Juan Martínez",
    notes: "Distribución para actualización de equipos en departamento de IT. Orden de trabajo #IT-2026-045."
  },
  {
    id: "TRX-2026-003",
    transactionId: "TRX-2026-003",
    date: new Date('2026-01-07T11:45:00'),
    productName: "Teclado Mecánico Logitech",
    productCode: "TEC-LOG-MEC-003",
    productImage: "https://images.unsplash.com/photo-1643871922079-a55448ed5b83",
    productImageAlt: "Teclado mecánico Logitech con retroiluminación RGB multicolor sobre superficie negra mate con diseño gaming profesional",
    type: "transferencia",
    quantity: 40,
    userName: "Juan Martínez",
    userRole: "Técnico de Almacén",
    userAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_16b9f22e3-1763295150822.png",
    userAvatarAlt: "Retrato profesional de hombre hispano con barba corta vistiendo polo azul y gafas de montura negra",
    locationFrom: "Zona C - Estante 15",
    locationTo: "Zona A - Estante 03",
    approved: true,
    approvedBy: "Carlos Rodríguez",
    notes: "Reorganización de inventario para optimizar espacio. Productos reubicados según nueva distribución de almacén."
  },
  {
    id: "TRX-2026-004",
    transactionId: "TRX-2026-004",
    date: new Date('2026-01-07T10:20:00'),
    productName: "Mouse Inalámbrico HP",
    productCode: "MOU-HP-WIR-004",
    productImage: "https://img.rocket.new/generatedImages/rocket_gen_img_16f5cba32-1766836038335.png",
    productImageAlt: "Mouse inalámbrico HP ergonómico de color negro con diseño moderno sobre mousepad gris con iluminación suave",
    type: "entrada",
    quantity: 100,
    userName: "Ana López",
    userRole: "Asistente de Almacén",
    userAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18c854778-1763300831090.png",
    userAvatarAlt: "Retrato profesional de mujer hispana joven con cabello negro recogido vistiendo camisa blanca y sonrisa amable",
    locationFrom: "Zona D - Estante 20",
    locationTo: null,
    approved: true,
    approvedBy: "Carlos Rodríguez",
    notes: "Recepción de stock de reposición. Verificación de calidad completada. Todos los productos funcionando correctamente."
  },
  {
    id: "TRX-2026-005",
    transactionId: "TRX-2026-005",
    date: new Date('2026-01-07T09:00:00'),
    productName: "Webcam Logitech HD Pro",
    productCode: "WEB-LOG-HDPRO-005",
    productImage: "https://images.unsplash.com/photo-1686843927302-e75c2c719c2d",
    productImageAlt: "Webcam Logitech HD Pro montada en monitor con lente de alta definición y diseño compacto negro profesional",
    type: "salida",
    quantity: 30,
    userName: "Carlos Rodríguez",
    userRole: "Supervisor de Almacén",
    userAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_103972665-1763296698542.png",
    userAvatarAlt: "Retrato profesional de hombre hispano con cabello negro corto vistiendo traje azul marino y camisa blanca",
    locationFrom: "Zona A - Estante 05",
    locationTo: "Departamento de Ventas - Piso 2",
    approved: true,
    approvedBy: "María González",
    notes: "Distribución para equipamiento de nuevas estaciones de trabajo en ventas. Instalación programada para mañana."
  },
  {
    id: "TRX-2026-006",
    transactionId: "TRX-2026-006",
    date: new Date('2026-01-06T16:30:00'),
    productName: "Auriculares Sony WH-1000XM4",
    productCode: "AUR-SON-WH1000-006",
    productImage: "https://images.unsplash.com/photo-1565055607721-a573a0654de6",
    productImageAlt: "Auriculares Sony WH-1000XM4 negros con cancelación de ruido sobre superficie blanca minimalista con iluminación profesional",
    type: "ajuste",
    quantity: -5,
    userName: "María González",
    userRole: "Coordinadora de Inventario",
    userAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_12aaa9cc3-1763297276826.png",
    userAvatarAlt: "Retrato profesional de mujer hispana con cabello castaño largo vistiendo blazer gris y blusa blanca",
    locationFrom: "Zona B - Estante 11",
    locationTo: null,
    approved: false,
    approvedBy: null,
    notes: "Ajuste por discrepancia detectada en inventario físico. Pendiente de aprobación de supervisor para investigación de faltante."
  },
  {
    id: "TRX-2026-007",
    transactionId: "TRX-2026-007",
    date: new Date('2026-01-06T14:15:00'),
    productName: "Impresora HP LaserJet Pro",
    productCode: "IMP-HP-LASER-007",
    productImage: "https://img.rocket.new/generatedImages/rocket_gen_img_18a62a665-1767105848906.png",
    productImageAlt: "Impresora HP LaserJet Pro blanca y gris con bandeja de papel abierta en oficina moderna con iluminación natural",
    type: "entrada",
    quantity: 12,
    userName: "Juan Martínez",
    userRole: "Técnico de Almacén",
    userAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_16b9f22e3-1763295150822.png",
    userAvatarAlt: "Retrato profesional de hombre hispano con barba corta vistiendo polo azul y gafas de montura negra",
    locationFrom: "Zona C - Estante 18",
    locationTo: null,
    approved: true,
    approvedBy: "Carlos Rodríguez",
    notes: "Recepción de equipos para renovación de parque de impresoras. Incluye garantía extendida de 3 años."
  },
  {
    id: "TRX-2026-008",
    transactionId: "TRX-2026-008",
    date: new Date('2026-01-06T11:45:00'),
    productName: "Router Cisco Enterprise",
    productCode: "ROU-CIS-ENT-008",
    productImage: "https://images.unsplash.com/photo-1561575130-7528293c5b13",
    productImageAlt: "Router Cisco Enterprise negro con múltiples puertos ethernet y luces LED indicadoras en rack de servidor profesional",
    type: "salida",
    quantity: 8,
    userName: "Ana López",
    userRole: "Asistente de Almacén",
    userAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18c854778-1763300831090.png",
    userAvatarAlt: "Retrato profesional de mujer hispana joven con cabello negro recogido vistiendo camisa blanca y sonrisa amable",
    locationFrom: "Zona D - Estante 22",
    locationTo: "Departamento de Redes - Sótano",
    approved: true,
    approvedBy: "Juan Martínez",
    notes: "Distribución para actualización de infraestructura de red. Instalación coordinada con equipo técnico externo."
  }];


  const mockChartData = [
  { date: '01 Ene', entradas: 145, salidas: 98 },
  { date: '02 Ene', entradas: 178, salidas: 112 },
  { date: '03 Ene', entradas: 156, salidas: 134 },
  { date: '04 Ene', entradas: 189, salidas: 156 },
  { date: '05 Ene', entradas: 167, salidas: 143 },
  { date: '06 Ene', entradas: 198, salidas: 167 },
  { date: '07 Ene', entradas: 210, salidas: 189 }];


  useEffect(() => {
    setFilteredMovements(mockMovements);

    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleFilterChange = (filters) => {
    let filtered = [...mockMovements];

    if (filters?.dateFrom) {
      filtered = filtered?.filter((m) => new Date(m.date) >= new Date(filters.dateFrom));
    }

    if (filters?.dateTo) {
      filtered = filtered?.filter((m) => new Date(m.date) <= new Date(filters.dateTo));
    }

    if (filters?.movementType) {
      filtered = filtered?.filter((m) => m?.type === filters?.movementType);
    }

    if (filters?.user) {
      filtered = filtered?.filter((m) => m?.userName?.toLowerCase()?.includes(filters?.user?.toLowerCase()));
    }

    if (filters?.productSearch) {
      const search = filters?.productSearch?.toLowerCase();
      filtered = filtered?.filter((m) =>
      m?.productName?.toLowerCase()?.includes(search) ||
      m?.productCode?.toLowerCase()?.includes(search)
      );
    }

    setFilteredMovements(filtered);
  };

  const handleSort = (key, direction) => {
    const sorted = [...filteredMovements]?.sort((a, b) => {
      let aVal = a?.[key];
      let bVal = b?.[key];

      if (key === 'date') {
        aVal = new Date(aVal);
        bVal = new Date(bVal);
      } else if (key === 'product') {
        aVal = a?.productName;
        bVal = b?.productName;
      }

      if (direction === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    setFilteredMovements(sorted);
  };

  const handleExport = () => {
    const csvContent = [
    ['Fecha', 'Producto', 'Código', 'Tipo', 'Cantidad', 'Usuario', 'Ubicación Origen', 'Ubicación Destino']?.join(','),
    ...filteredMovements?.map((m) => [
    new Date(m.date)?.toLocaleString('es-ES'),
    m?.productName,
    m?.productCode,
    m?.type,
    m?.quantity,
    m?.userName,
    m?.locationFrom,
    m?.locationTo || 'N/A']?.
    join(','))]?.
    join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `historial_movimientos_${new Date()?.toISOString()?.split('T')?.[0]}.csv`;
    link?.click();
  };

  const handleViewDetails = (movement) => {
    setSelectedMovement(movement);
  };

  const handleCloseModal = () => {
    setSelectedMovement(null);
  };

  const handleDismissNotification = (id) => {
    setNotifications((prev) => prev?.filter((n) => n?.id !== id));
  };

  const handleLogout = () => {
    console.log('Cerrando sesión...');
  };

  return (
    <div className="min-h-screen bg-background">
      <TabNavigation />
      <div className="fixed top-[60px] right-24 z-dropdown">
        <UserContextMenu
          userName="Steven Flores"
          userRole="Supervisor de Almacén"
          userAvatar="https://randomuser.me/api/portraits/men/32.jpg"
          onLogout={handleLogout} />

      </div>
      <BreadcrumbTrail />
      {notifications?.length > 0 &&
      <NotificationBanner
        notifications={notifications}
        onDismiss={handleDismissNotification}
        autoHideDuration={10000} />

      }
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 md:mb-12 gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-8">
              Historial de Movimientos
            </h1>
            <p className="text-sm md:text-base font-body text-muted-foreground">
              Auditoría completa de transacciones y movimientos de inventario
            </p>
          </div>
          <div className="flex items-center gap-12">
            <Button
              variant="outline"
              iconName="RefreshCw"
              iconPosition="left"
              className="w-full sm:w-auto">

              Actualizar
            </Button>
          </div>
        </div>

        <MovementSummary statistics={mockStatistics} />

        <MovementFilters
          onFilterChange={handleFilterChange}
          onExport={handleExport} />


        <MovementChart chartData={mockChartData} />

        <div className="mt-24">
          {isMobile ?
          <MovementTimeline
            movements={filteredMovements}
            onViewDetails={handleViewDetails} /> :


          <MovementTable
            movements={filteredMovements}
            onViewDetails={handleViewDetails}
            onSort={handleSort} />

          }
        </div>

        {filteredMovements?.length === 0 &&
        <div className="bg-card rounded-lg shadow-md p-8 text-center">
            <Icon name="Search" size={64} className="text-muted-foreground mx-auto mb-18" />
            <h3 className="text-xl font-heading font-semibold text-foreground mb-12">
              No se encontraron movimientos
            </h3>
            <p className="text-sm font-body text-muted-foreground">
              Intenta ajustar los filtros de búsqueda para ver más resultados
            </p>
          </div>
        }
      </main>
      {selectedMovement &&
      <MovementDetailsModal
        movement={selectedMovement}
        onClose={handleCloseModal} />

      }
    </div>);

};

export default ProductMovementHistory;
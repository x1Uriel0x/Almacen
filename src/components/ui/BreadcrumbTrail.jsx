import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const BreadcrumbTrail = ({ customItems = null }) => {
  const location = useLocation();

  const routeLabels = {
    '/inventory-management': 'Gestión de Inventario',
    '/product-movement-history': 'Historial de Movimientos',
    '/analytics-dashboard': 'Panel de Análisis'
  };

  const generateBreadcrumbs = () => {
    if (customItems) {
      return customItems;
    }

    const pathSegments = location?.pathname?.split('/')?.filter(Boolean);
    const breadcrumbs = [{ label: 'Inicio', path: '/' }];

    let currentPath = '';
    pathSegments?.forEach((segment) => {
      currentPath += `/${segment}`;
      const label = routeLabels?.[currentPath] || segment?.charAt(0)?.toUpperCase() + segment?.slice(1);
      breadcrumbs?.push({ label, path: currentPath });
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  return (
    <nav 
      className="bg-background border-b border-border py-12 px-24"
      aria-label="Breadcrumb"
    >
      <div className="max-w-screen-2xl mx-auto">
        <ol className="flex items-center space-x-8 text-sm font-caption">
          {breadcrumbs?.map((crumb, index) => {
            const isLast = index === breadcrumbs?.length - 1;
            const isFirst = index === 0;

            return (
              <li key={crumb?.path} className="flex items-center">
                {!isFirst && (
                  <Icon 
                    name="ChevronRight" 
                    size={16} 
                    className="mx-8 text-muted-foreground"
                  />
                )}
                {isLast ? (
                  <span className="text-foreground font-medium">
                    {crumb?.label}
                  </span>
                ) : (
                  <Link
                    to={crumb?.path}
                    className="text-muted-foreground hover:text-primary transition-smooth"
                  >
                    {crumb?.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>

        <button
          onClick={() => window.history?.back()}
          className="lg:hidden mt-12 flex items-center text-sm text-primary font-medium transition-smooth hover:translate-hover"
        >
          <Icon name="ArrowLeft" size={16} className="mr-6" />
          <span>Volver</span>
        </button>
      </div>
    </nav>
  );
};

export default BreadcrumbTrail;
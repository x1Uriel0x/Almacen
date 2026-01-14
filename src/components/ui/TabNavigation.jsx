import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const TabNavigation = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationItems = [
    {
      label: 'Gestión de Inventario',
      path: '/inventory-management',
      icon: 'Package'
    },
    {
      label: 'Historial de Movimientos',
      path: '/product-movement-history',
      icon: 'History'
    },
    {
      label: 'Panel de Análisis',
      path: '/analytics-dashboard',
      icon: 'BarChart3'
    }
  ];

  const isActive = (path) => location?.pathname === path;

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-card shadow-md z-navigation">
        <div className="max-w-screen-2xl mx-auto px-24">
          <div className="flex items-center justify-between h-[60px]">
            <div className="flex items-center">
              <div className="flex items-center justify-center w-[48px] h-[48px] bg-primary/10 rounded-lg transition-smooth">
                <Icon name="Warehouse" size={28} color="var(--color-primary)" />
              </div>
              <span className="ml-12 text-xl font-heading font-semibold text-foreground">
                WarehouseTracker
              </span>
            </div>

            <div className="hidden lg:flex items-center space-x-6">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  className={`
                    flex items-center px-18 py-12 rounded-md font-body font-medium
                    transition-smooth hover:translate-hover
                    ${
                      isActive(item?.path)
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }
                  `}
                >
                  <Icon 
                    name={item?.icon} 
                    size={20} 
                    className="mr-8"
                  />
                  <span>{item?.label}</span>
                </Link>
              ))}
            </div>

            <button
              onClick={toggleMobileMenu}
              className="lg:hidden fixed top-4 right-4 z-50 p-12 bg-card rounded-md shadow-md transition-smooth hover:bg-muted"
              aria-label="Toggle menu"
            >
              <Icon 
                name={mobileMenuOpen ? 'X' : 'Menu'} 
                size={24} 
                color="var(--color-foreground)"
              />
            </button>
          </div>
        </div>
      </nav>
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-background z-modal lg:hidden"
          style={{ top: '60px' }}
        >
          <div className="flex flex-col p-24 space-y-12">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                onClick={closeMobileMenu}
                className={`
                  flex items-center px-18 py-18 rounded-md font-body font-medium text-lg
                  transition-smooth
                  ${
                    isActive(item?.path)
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }
                `}
              >
                <Icon 
                  name={item?.icon} 
                  size={24} 
                  className="mr-12"
                />
                <span>{item?.label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
      <div className="h-[60px]" />
    </>
  );
};

export default TabNavigation;
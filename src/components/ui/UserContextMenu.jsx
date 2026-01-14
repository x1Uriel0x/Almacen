import React, { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';

const UserContextMenu = ({ 
  userName = 'Usuario',
  userRole = 'Administrador',
  userAvatar = null,
  onLogout = null
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef?.current && !menuRef?.current?.contains(event?.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event?.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    setIsOpen(false);
    if (onLogout) {
      onLogout();
    }
  };

  const menuItems = [
    {
      label: 'Mi Perfil',
      icon: 'User',
      onClick: () => {
        setIsOpen(false);
      }
    },
    {
      label: 'Configuración',
      icon: 'Settings',
      onClick: () => {
        setIsOpen(false);
      }
    },
    {
      label: 'Ayuda',
      icon: 'HelpCircle',
      onClick: () => {
        setIsOpen(false);
      }
    },
    {
      label: 'Cerrar Sesión',
      icon: 'LogOut',
      onClick: handleLogout,
      variant: 'danger'
    }
  ];

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={toggleMenu}
        className="flex items-center space-x-12 p-8 rounded-md transition-smooth hover:bg-muted"
        aria-label="Menú de usuario"
        aria-expanded={isOpen}
      >
        <div className="flex items-center justify-center w-[40px] h-[40px] bg-primary/10 rounded-full overflow-hidden">
          {userAvatar ? (
            <img 
              src={userAvatar} 
              alt={userName}
              className="w-full h-full object-cover"
            />
          ) : (
            <Icon name="User" size={20} color="var(--color-primary)" />
          )}
        </div>
        <div className="hidden lg:block text-left">
          <p className="text-sm font-body font-medium text-foreground">
            {userName}
          </p>
          <p className="text-xs font-caption text-muted-foreground">
            {userRole}
          </p>
        </div>
        <Icon 
          name={isOpen ? 'ChevronUp' : 'ChevronDown'} 
          size={16} 
          className="hidden lg:block text-muted-foreground"
        />
      </button>
      {isOpen && (
        <div 
          className="absolute right-0 mt-8 w-[240px] bg-popover rounded-md shadow-xl border border-border overflow-hidden z-dropdown"
          role="menu"
        >
          <div className="p-18 border-b border-border lg:hidden">
            <p className="text-sm font-body font-medium text-popover-foreground">
              {userName}
            </p>
            <p className="text-xs font-caption text-muted-foreground mt-4">
              {userRole}
            </p>
          </div>

          <div className="py-8">
            {menuItems?.map((item, index) => (
              <button
                key={index}
                onClick={item?.onClick}
                className={`
                  w-full flex items-center px-18 py-12 text-left
                  transition-smooth hover:bg-muted
                  ${item?.variant === 'danger' ?'text-error hover:bg-error/10' :'text-popover-foreground'
                  }
                `}
                role="menuitem"
              >
                <Icon 
                  name={item?.icon} 
                  size={18} 
                  className="mr-12"
                />
                <span className="text-sm font-body font-medium">
                  {item?.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserContextMenu;
import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const NotificationBanner = ({ 
  notifications = [],
  onDismiss = null,
  autoHideDuration = null
}) => {
  const [visibleNotifications, setVisibleNotifications] = useState(notifications);

  useEffect(() => {
    setVisibleNotifications(notifications);
  }, [notifications]);

  useEffect(() => {
    if (autoHideDuration && visibleNotifications?.length > 0) {
      const timer = setTimeout(() => {
        handleDismiss(visibleNotifications?.[0]?.id);
      }, autoHideDuration);

      return () => clearTimeout(timer);
    }
  }, [visibleNotifications, autoHideDuration]);

  const handleDismiss = (id) => {
    setVisibleNotifications(prev => prev?.filter(notif => notif?.id !== id));
    if (onDismiss) {
      onDismiss(id);
    }
  };

  const getNotificationStyles = (severity) => {
    const styles = {
      info: {
        bg: 'bg-primary/10',
        border: 'border-primary',
        text: 'text-primary',
        icon: 'Info'
      },
      success: {
        bg: 'bg-success/10',
        border: 'border-success',
        text: 'text-success',
        icon: 'CheckCircle2'
      },
      warning: {
        bg: 'bg-warning/10',
        border: 'border-warning',
        text: 'text-warning-foreground',
        icon: 'AlertTriangle'
      },
      error: {
        bg: 'bg-error/10',
        border: 'border-error',
        text: 'text-error',
        icon: 'XCircle'
      }
    };

    return styles?.[severity] || styles?.info;
  };

  if (visibleNotifications?.length === 0) {
    return null;
  }

  return (
    <div className="bg-background border-b border-border z-notification">
      <div className="max-w-screen-2xl mx-auto px-24 py-12">
        {visibleNotifications?.map((notification) => {
          const styles = getNotificationStyles(notification?.severity);
          
          return (
            <div
              key={notification?.id}
              className={`
                flex items-start justify-between p-18 rounded-md border-l-4
                ${styles?.bg} ${styles?.border} mb-12 last:mb-0
                transition-smooth
              `}
              role="alert"
            >
              <div className="flex items-start flex-1">
                <Icon 
                  name={styles?.icon} 
                  size={20} 
                  className={`${styles?.text} mr-12 mt-2 flex-shrink-0`}
                />
                <div className="flex-1">
                  {notification?.title && (
                    <h4 className={`font-heading font-semibold ${styles?.text} mb-4`}>
                      {notification?.title}
                    </h4>
                  )}
                  <p className="text-sm font-body text-foreground">
                    {notification?.message}
                  </p>
                  {notification?.timestamp && (
                    <p className="text-xs font-caption text-muted-foreground mt-6">
                      {new Date(notification.timestamp)?.toLocaleString('es-ES')}
                    </p>
                  )}
                </div>
              </div>
              <button
                onClick={() => handleDismiss(notification?.id)}
                className={`
                  ml-18 p-6 rounded-md transition-smooth
                  hover:bg-muted hover:scale-press
                  ${styles?.text}
                `}
                aria-label="Cerrar notificación"
              >
                <Icon name="X" size={18} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default NotificationBanner;
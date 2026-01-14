import React from 'react';


const ChartCard = ({ title, subtitle, children, actions }) => {
  return (
    <div className="bg-card rounded-lg p-18 md:p-24 lg:p-28 shadow-md border border-border">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-18 md:mb-24 gap-12">
        <div className="flex-1">
          <h3 className="text-lg md:text-xl lg:text-2xl font-heading font-semibold text-foreground mb-4">
            {title}
          </h3>
          {subtitle && (
            <p className="text-sm md:text-base font-caption text-muted-foreground">
              {subtitle}
            </p>
          )}
        </div>
        {actions && (
          <div className="flex items-center gap-8">
            {actions}
          </div>
        )}
      </div>
      <div className="w-full">
        {children}
      </div>
    </div>
  );
};

export default ChartCard;

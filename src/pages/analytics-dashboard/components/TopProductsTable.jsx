import React from 'react';
import Icon from '../../../components/AppIcon';

const TopProductsTable = ({ products }) => {
  const getTrendIcon = (trend) => {
    if (trend > 0) return { icon: 'TrendingUp', color: 'text-success' };
    if (trend < 0) return { icon: 'TrendingDown', color: 'text-error' };
    return { icon: 'Minus', color: 'text-muted-foreground' };
  };

  return (
    <div className="bg-card rounded-lg p-18 md:p-24 lg:p-28 shadow-md border border-border">
      <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-18">
        Productos Más Movidos
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-12 px-8 text-sm font-body font-semibold text-muted-foreground">
                Posición
              </th>
              <th className="text-left py-12 px-8 text-sm font-body font-semibold text-muted-foreground">
                Producto
              </th>
              <th className="text-left py-12 px-8 text-sm font-body font-semibold text-muted-foreground">
                Categoría
              </th>
              <th className="text-right py-12 px-8 text-sm font-body font-semibold text-muted-foreground">
                Movimientos
              </th>
              <th className="text-right py-12 px-8 text-sm font-body font-semibold text-muted-foreground">
                Tendencia
              </th>
            </tr>
          </thead>
          <tbody>
            {products?.map((product, index) => {
              const trendInfo = getTrendIcon(product?.trend);
              return (
                <tr key={product?.id} className="border-b border-border hover:bg-muted/50 transition-smooth">
                  <td className="py-18 px-8">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-semibold text-sm data-text">
                      {index + 1}
                    </div>
                  </td>
                  <td className="py-18 px-8">
                    <p className="text-sm md:text-base font-body font-medium text-foreground">
                      {product?.name}
                    </p>
                    <p className="text-xs md:text-sm font-caption text-muted-foreground">
                      SKU: {product?.sku}
                    </p>
                  </td>
                  <td className="py-18 px-8">
                    <span className="inline-flex items-center px-12 py-6 rounded-full bg-accent/10 text-accent text-xs md:text-sm font-caption">
                      {product?.category}
                    </span>
                  </td>
                  <td className="py-18 px-8 text-right">
                    <p className="text-sm md:text-base font-body font-semibold text-foreground data-text">
                      {product?.movements?.toLocaleString('es-ES')}
                    </p>
                  </td>
                  <td className="py-18 px-8 text-right">
                    <div className={`flex items-center justify-end ${trendInfo?.color}`}>
                      <Icon name={trendInfo?.icon} size={16} className="mr-4" />
                      <span className="text-sm font-body font-medium data-text">
                        {Math.abs(product?.trend)}%
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TopProductsTable;
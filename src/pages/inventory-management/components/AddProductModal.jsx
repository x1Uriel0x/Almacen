  import React, { useState } from 'react';
  import { useForm } from 'react-hook-form';
  import Icon from '../../../components/AppIcon';
  import Button from '../../../components/ui/Button';
  import Input from '../../../components/ui/Input';
  import Select from '../../../components/ui/Select';
  import { supabase } from '../../../lib/supabase';

  const AddProductModal = ({ isOpen, onClose, onProductAdded }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const {
      register,
      handleSubmit,
      reset,
      formState: { errors }
    } = useForm();

    const categoryOptions = [
      { value: 'Electrónica', label: 'Electrónica' },
      { value: 'Muebles', label: 'Muebles' },
      { value: 'Ropa', label: 'Ropa' },
      { value: 'Alimentos', label: 'Alimentos' },
      { value: 'Herramientas', label: 'Herramientas' }
    ];

    const locationOptions = [
      { value: 'A1', label: 'A1' },
      { value: 'A2', label: 'A2' },
      { value: 'B1', label: 'B1' },
      { value: 'B2', label: 'B2' },
      { value: 'C1', label: 'C1' }
    ];

    const getProductStatus = (stock, minStock) => {
      if (stock === 0) return 'out_of_stock';
      if (stock < minStock) return 'low_stock';
      if (stock > minStock * 2) return 'overstocked';
      return 'in_stock';
    };

    const onSubmit = async (data) => {
      setIsLoading(true);
      setError('');

      try {
        const stock = parseInt(data.stock);
        const minStock = parseInt(data.minStock);
        const status = getProductStatus(stock, minStock);
        const lastMovement = new Date().toISOString();

        const newProduct = {
          code: data.code,
          name: data.name,
          category: data.category,
          stock,
          location: data.location,
          last_movement: new Date().toISOString(),
          status,
          min_stock: minStock
  };


        // Insert into Supabase
        const { data: insertedProduct, error: supabaseError } = await supabase
          .from('products')
          .insert([newProduct])
          .select()
          .single();

        if (supabaseError) {
          throw supabaseError;
        }

        // Call the callback to update local state
        if (onProductAdded) {
          onProductAdded({ ...newProduct, id: insertedProduct.id });
        }

        reset();
        onClose();
      } catch (err) {
        console.error('Error adding product:', err);
        setError('Error al agregar el producto. Por favor, inténtalo de nuevo.');
      } finally {
        setIsLoading(false);
      }
    };

    const handleClose = () => {
      reset();
      setError('');
      onClose();
    };

    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-modal flex items-center justify-center p-18">
        <div className="bg-card rounded-lg shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-card border-b border-border p-24 flex items-center justify-between z-10">
            <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
              Agregar Nuevo Producto
            </h2>
            <button
              onClick={handleClose}
              className="p-8 rounded-md hover:bg-muted transition-smooth"
              aria-label="Cerrar modal"
            >
              <Icon name="X" size={24} className="text-muted-foreground" />
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="p-24 space-y-18">
            {error && (
              <div className="p-12 bg-destructive/10 border border-destructive/20 rounded-md">
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            <Input
              label="Código del Producto"
              placeholder="Ej: ELEC-001"
              {...register('code', {
                required: 'El código es obligatorio',
                pattern: {
                  value: /^[A-Z]{4}-\d{3}$/,
                  message: 'Formato: XXXX-000'
                }
              })}
              error={errors.code?.message}
              required
            />

            <Input
              label="Nombre del Producto"
              placeholder="Ej: Laptop Dell XPS 15"
              {...register('name', {
                required: 'El nombre es obligatorio',
                minLength: {
                  value: 3,
                  message: 'Mínimo 3 caracteres'
                }
              })}
              error={errors.name?.message}
              required
            />

            <Select
              label="Categoría"
              options={categoryOptions}
              {...register('category', { required: 'Selecciona una categoría' })}
              error={errors.category?.message}
              required
            />
            <Input
              label="Stock Inicial"
              type="number"
              placeholder="0"
              {...register('stock', {
                required: 'El stock es obligatorio',
                min: {
                  value: 0,
                  message: 'El stock debe ser mayor o igual a 0'
                }
              })}
              error={errors.stock?.message}
              required
            />

            <Select
              label="Ubicación"
              options={locationOptions}
              {...register('location', { required: 'Selecciona una ubicación' })}
              error={errors.location?.message}
              required
            />

            <Input
              label="Stock Mínimo"
              type="number"
              placeholder="10"
              {...register('minStock', {
                required: 'El stock mínimo es obligatorio',
                min: {
                  value: 1,
                  message: 'El stock mínimo debe ser mayor a 0'
                }
              })}
              error={errors.minStock?.message}
              required
            />

            <div className="flex flex-col sm:flex-row gap-12 justify-end pt-12">
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                disabled={isLoading}
                className="w-full sm:w-auto"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                variant="default"
                disabled={isLoading}
                className="w-full sm:w-auto"
              >
                {isLoading ? 'Agregando...' : 'Agregar Producto'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  export default AddProductModal;

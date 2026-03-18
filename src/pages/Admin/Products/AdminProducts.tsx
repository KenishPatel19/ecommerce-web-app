import React, { useEffect, useState } from 'react';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { fetchProducts, deleteProduct, createProduct, updateProduct } from '@/redux/slices/productSlice';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import type { Product } from '@/types';
import Button from '@/components/Button/Button';
import Modal from '@/components/Modal/Modal';
import { formatPrice } from '@/utils/helpers';
import toast from 'react-hot-toast';
import styles from './AdminProducts.module.scss';

const schema = yup.object({
  name: yup.string().required('Name is required'),
  description: yup.string().required('Description is required'),
  price: yup.number().positive().required('Price is required'),
  originalPrice: yup.number().positive().required('Original price is required'),
  category: yup.string().required('Category is required'),
  brand: yup.string().required('Brand is required'),
  stock: yup.number().min(0).required('Stock is required'),
  images: yup.string().required('Image URL is required'),
});

type FormData = yup.InferType<typeof schema>;

const AdminProducts: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items: products, isLoading } = useAppSelector((state) => state.products);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    dispatch(fetchProducts({}));
  }, [dispatch]);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const openCreate = () => {
    setEditingProduct(null);
    reset({});
    setIsModalOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditingProduct(product);
    reset({
      name: product.name,
      description: product.description,
      price: product.price,
      originalPrice: product.originalPrice,
      category: product.category,
      brand: product.brand,
      stock: product.stock,
      images: product.images[0],
    });
    setIsModalOpen(true);
  };

  const onSubmit = async (data: FormData) => {
    const productData = {
      ...data,
      images: [data.images],
      tags: [],
      rating: 4.5,
      reviewCount: 0,
      featured: false,
      createdAt: new Date().toISOString(),
    };

    if (editingProduct) {
      await dispatch(updateProduct({ id: editingProduct.id, data: productData }));
      toast.success('Product updated!');
    } else {
      await dispatch(createProduct(productData));
      toast.success('Product created!');
    }
    setIsModalOpen(false);
    reset({});
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this product?')) {
      await dispatch(deleteProduct(id));
      toast.success('Product deleted');
    }
  };

  return (
    <div className={styles.admin_products}>
      <div className={styles.admin_products__header}>
        <h1>Products Management</h1>
        <Button onClick={openCreate} leftIcon={<span>+</span>}>Add Product</Button>
      </div>

      <div className={styles.admin_products__table}>
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>
                  <div className={styles.product__cell}>
                    <img src={product.images[0]} alt={product.name} />
                    <div>
                      <p className={styles.product__name}>{product.name}</p>
                      <p className={styles.product__brand}>{product.brand}</p>
                    </div>
                  </div>
                </td>
                <td>{product.category}</td>
                <td>{formatPrice(product.price)}</td>
                <td>
                  <span className={`${styles.stock} ${product.stock === 0 ? styles['stock--out'] : product.stock < 10 ? styles['stock--low'] : styles['stock--in']}`}>
                    {product.stock}
                  </span>
                </td>
                <td>★ {product.rating}</td>
                <td>
                  <div className={styles.actions}>
                    <button className={styles.actions__edit} onClick={() => openEdit(product)}>Edit</button>
                    <button className={styles.actions__delete} onClick={() => handleDelete(product.id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProduct ? 'Edit Product' : 'Add New Product'}
        size="lg"
      >
        <form onSubmit={handleSubmit(onSubmit)} className={styles.modal__form}>
          <div className={styles.form__grid}>
            <div className={`${styles.form__group} ${styles['form__group--full']}`}>
              <label>Product Name</label>
              <input {...register('name')} placeholder="iPhone 15 Pro" />
              {errors.name && <span>{errors.name.message}</span>}
            </div>
            <div className={`${styles.form__group} ${styles['form__group--full']}`}>
              <label>Description</label>
              <textarea {...register('description')} rows={3} placeholder="Product description..." />
              {errors.description && <span>{errors.description.message}</span>}
            </div>
            <div className={styles.form__group}>
              <label>Price (₹)</label>
              <input type="number" {...register('price')} placeholder="99999" />
              {errors.price && <span>{errors.price.message}</span>}
            </div>
            <div className={styles.form__group}>
              <label>Original Price (₹)</label>
              <input type="number" {...register('originalPrice')} placeholder="119999" />
              {errors.originalPrice && <span>{errors.originalPrice.message}</span>}
            </div>
            <div className={styles.form__group}>
              <label>Category</label>
              <input {...register('category')} placeholder="Electronics" />
              {errors.category && <span>{errors.category.message}</span>}
            </div>
            <div className={styles.form__group}>
              <label>Brand</label>
              <input {...register('brand')} placeholder="Apple" />
              {errors.brand && <span>{errors.brand.message}</span>}
            </div>
            <div className={styles.form__group}>
              <label>Stock</label>
              <input type="number" {...register('stock')} placeholder="50" />
              {errors.stock && <span>{errors.stock.message}</span>}
            </div>
            <div className={`${styles.form__group} ${styles['form__group--full']}`}>
              <label>Image URL</label>
              <input {...register('images')} placeholder="https://..." />
              {errors.images && <span>{errors.images.message}</span>}
            </div>
          </div>
          <div className={styles.modal__actions}>
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" isLoading={isLoading}>
              {editingProduct ? 'Update Product' : 'Create Product'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminProducts;

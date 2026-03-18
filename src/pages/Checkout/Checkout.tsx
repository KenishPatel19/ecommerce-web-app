import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useAppSelector } from '@/hooks/useAppSelector';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAuth } from '@/hooks/useAuth';
import { createOrder } from '@/redux/slices/orderSlice';
import { clearCart } from '@/redux/slices/cartSlice';
import Button from '@/components/Button/Button';
import { formatPrice } from '@/utils/helpers';
import toast from 'react-hot-toast';
import styles from './Checkout.module.scss';

const schema = yup.object({
  street: yup.string().required('Street is required'),
  city: yup.string().required('City is required'),
  state: yup.string().required('State is required'),
  zip: yup.string().required('ZIP is required'),
  paymentMethod: yup.string().required('Select payment method'),
});

type FormData = yup.InferType<typeof schema>;

const Checkout: React.FC = () => {
  const { items } = useAppSelector((state) => state.cart);
  const { user } = useAuth();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<'address' | 'payment' | 'review'>('address');

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal > 499 ? 0 : 49;
  const total = subtotal + shipping;

  const { register, handleSubmit, formState: { errors }, getValues } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      street: user?.address?.street || '',
      city: user?.address?.city || '',
      state: user?.address?.state || '',
      zip: user?.address?.zip || '',
      paymentMethod: 'card',
    },
  });

  const onSubmit = async (data: FormData) => {
    if (!user) return;
    setIsProcessing(true);
    // Simulate payment processing
    await new Promise((r) => setTimeout(r, 2000));
    const result = await dispatch(createOrder({
      userId: user.id,
      items: items.map((i) => ({
        productId: i.productId,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
        image: i.image,
      })),
      total,
      status: 'confirmed',
      paymentMethod: data.paymentMethod,
      paymentStatus: 'paid',
      shippingAddress: { street: data.street, city: data.city, state: data.state, zip: data.zip },
      trackingNumber: `TRK${Date.now()}`,
      createdAt: new Date().toISOString(),
      deliveredAt: null,
    }));
    setIsProcessing(false);
    if (createOrder.fulfilled.match(result)) {
      dispatch(clearCart());
      toast.success('Order placed successfully! 🎉');
      navigate(`/orders/${result.payload.id}`);
    }
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className={styles.checkout}>
      <div className="container">
        <h1 className={styles.checkout__title}>Checkout</h1>

        {/* Steps */}
        <div className={styles.checkout__steps}>
          {(['address', 'payment', 'review'] as const).map((s, idx) => (
            <div
              key={s}
              className={`${styles.checkout__step} ${step === s ? styles['checkout__step--active'] : ''} ${['address', 'payment', 'review'].indexOf(step) > idx ? styles['checkout__step--done'] : ''}`}
            >
              <span>{idx + 1}</span>
              <p>{s.charAt(0).toUpperCase() + s.slice(1)}</p>
            </div>
          ))}
        </div>

        <div className={styles.checkout__layout}>
          <form onSubmit={handleSubmit(onSubmit)} className={styles.checkout__form}>
            {/* Address */}
            {step === 'address' && (
              <div className={styles.checkout__section}>
                <h2>Delivery Address</h2>
                <div className={styles.form__grid}>
                  <div className={`${styles.form__group} ${styles['form__group--full']}`}>
                    <label>Street Address</label>
                    <input placeholder="123 Main Street" {...register('street')} />
                    {errors.street && <span>{errors.street.message}</span>}
                  </div>
                  <div className={styles.form__group}>
                    <label>City</label>
                    <input placeholder="Mumbai" {...register('city')} />
                    {errors.city && <span>{errors.city.message}</span>}
                  </div>
                  <div className={styles.form__group}>
                    <label>State</label>
                    <input placeholder="Maharashtra" {...register('state')} />
                    {errors.state && <span>{errors.state.message}</span>}
                  </div>
                  <div className={styles.form__group}>
                    <label>ZIP Code</label>
                    <input placeholder="400001" {...register('zip')} />
                    {errors.zip && <span>{errors.zip.message}</span>}
                  </div>
                </div>
                <Button type="button" size="lg" onClick={() => setStep('payment')}>
                  Continue to Payment →
                </Button>
              </div>
            )}

            {/* Payment */}
            {step === 'payment' && (
              <div className={styles.checkout__section}>
                <h2>Payment Method</h2>
                <div className={styles.payment__options}>
                  {[
                    { value: 'card', label: '💳 Credit / Debit Card', desc: 'Visa, Mastercard, RuPay' },
                    { value: 'upi', label: '📱 UPI', desc: 'GPay, PhonePe, Paytm' },
                    { value: 'netbanking', label: '🏦 Net Banking', desc: 'All major banks' },
                    { value: 'cod', label: '💵 Cash on Delivery', desc: 'Pay when delivered' },
                  ].map((opt) => (
                    <label key={opt.value} className={styles.payment__option}>
                      <input type="radio" value={opt.value} {...register('paymentMethod')} />
                      <div className={styles.payment__option_content}>
                        <span className={styles.payment__option_label}>{opt.label}</span>
                        <span className={styles.payment__option_desc}>{opt.desc}</span>
                      </div>
                    </label>
                  ))}
                </div>

                {/* Mock Card UI */}
                <div className={styles.payment__card_ui}>
                  <div className={styles.payment__card}>
                    <div className={styles.payment__card_chip}>💳</div>
                    <p className={styles.payment__card_number}>•••• •••• •••• 4242</p>
                    <div className={styles.payment__card_footer}>
                      <span>DEMO CARD</span>
                      <span>12/28</span>
                    </div>
                  </div>
                </div>

                <div className={styles.checkout__btn_group}>
                  <Button type="button" variant="outline" onClick={() => setStep('address')}>← Back</Button>
                  <Button type="button" size="lg" onClick={() => setStep('review')}>Review Order →</Button>
                </div>
              </div>
            )}

            {/* Review */}
            {step === 'review' && (
              <div className={styles.checkout__section}>
                <h2>Review Order</h2>
                <div className={styles.review__address}>
                  <h4>Delivering to:</h4>
                  <p>{getValues('street')}, {getValues('city')}, {getValues('state')} - {getValues('zip')}</p>
                </div>
                <div className={styles.review__items}>
                  {items.map((item) => (
                    <div key={item.productId} className={styles.review__item}>
                      <img src={item.image} alt={item.name} />
                      <div>
                        <p>{item.name}</p>
                        <p>Qty: {item.quantity} × {formatPrice(item.price)}</p>
                      </div>
                      <p>{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
                <div className={styles.checkout__btn_group}>
                  <Button type="button" variant="outline" onClick={() => setStep('payment')}>← Back</Button>
                  <Button type="submit" size="lg" isLoading={isProcessing}>
                    {isProcessing ? 'Processing...' : `Place Order • ${formatPrice(total)}`}
                  </Button>
                </div>
              </div>
            )}
          </form>

          {/* Order Summary */}
          <div className={styles.checkout__summary}>
            <h3>Order Summary</h3>
            {items.map((item) => (
              <div key={item.productId} className={styles.checkout__summary_item}>
                <span>{item.name} × {item.quantity}</span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
            <div className={styles.checkout__summary_row}>
              <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
            </div>
            <div className={styles.checkout__summary_row}>
              <span>Shipping</span>
              <span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
            </div>
            <div className={`${styles.checkout__summary_row} ${styles['checkout__summary_row--total']}`}>
              <span>Total</span><span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

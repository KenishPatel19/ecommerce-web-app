import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useAuth } from '@/hooks/useAuth';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { updateProfile } from '@/redux/slices/authSlice';
import Button from '@/components/Button/Button';
import { getInitials } from '@/utils/helpers';
import toast from 'react-hot-toast';
import styles from './Profile.module.scss';

const schema = yup.object({
  name: yup.string().min(2).required('Name is required'),
  phone: yup.string().default(''),
  street: yup.string().default(''),
  city: yup.string().default(''),
  state: yup.string().default(''),
  zip: yup.string().default(''),
});

type FormData = {
  name: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zip: string;
};

const Profile: React.FC = () => {
  const { user } = useAuth();
  const dispatch = useAppDispatch();
  const [isEditing, setIsEditing] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: yupResolver(schema) as never,
    defaultValues: {
      name: user?.name || '',
      phone: user?.phone || '',
      street: user?.address?.street || '',
      city: user?.address?.city || '',
      state: user?.address?.state || '',
      zip: user?.address?.zip || '',
    },
  });

  const onSubmit = async (data: FormData) => {
    if (!user) return;
    const result = await dispatch(updateProfile({
      id: user.id,
      data: {
        name: data.name,
        phone: data.phone,
        address: {
          street: data.street,
          city: data.city,
          state: data.state,
          zip: data.zip,
        },
      },
    }));
    if (updateProfile.fulfilled.match(result)) {
      toast.success('Profile updated!');
      setIsEditing(false);
    }
  };

  return (
    <div className={styles.profile}>
      <div className="container">
        <div className={styles.profile__layout}>
          {/* Sidebar */}
          <div className={styles.profile__sidebar}>
            <div className={styles.profile__avatar}>
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} />
              ) : (
                <div className={styles.profile__initials}>{getInitials(user?.name || 'U')}</div>
              )}
            </div>
            <h2 className={styles.profile__name}>{user?.name}</h2>
            <p className={styles.profile__email}>{user?.email}</p>
            <span className={styles.profile__role}>{user?.role}</span>
          </div>

          {/* Main */}
          <div className={styles.profile__main}>
            <div className={styles.profile__section}>
              <div className={styles.profile__section_header}>
                <h2>Personal Information</h2>
                <button
                  className={styles.profile__edit_btn}
                  onClick={() => setIsEditing((p) => !p)}
                >
                  {isEditing ? 'Cancel' : '✏️ Edit'}
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className={styles.profile__form}>
                <div className={styles.form__grid}>
                  <div className={styles.form__group}>
                    <label>Full Name</label>
                    <input {...register('name')} disabled={!isEditing} />
                    {errors.name && <span>{errors.name.message}</span>}
                  </div>
                  <div className={styles.form__group}>
                    <label>Phone Number</label>
                    <input {...register('phone')} disabled={!isEditing} placeholder="9876543210" />
                  </div>
                  <div className={styles.form__group}>
                    <label>Email</label>
                    <input value={user?.email} disabled readOnly />
                  </div>
                  <div className={styles.form__group}>
                    <label>Role</label>
                    <input value={user?.role} disabled readOnly />
                  </div>
                </div>

                <h3 className={styles.profile__sub_title}>Delivery Address</h3>
                <div className={styles.form__grid}>
                  <div className={`${styles.form__group} ${styles['form__group--full']}`}>
                    <label>Street Address</label>
                    <input {...register('street')} disabled={!isEditing} placeholder="123 Main Street" />
                  </div>
                  <div className={styles.form__group}>
                    <label>City</label>
                    <input {...register('city')} disabled={!isEditing} placeholder="Mumbai" />
                  </div>
                  <div className={styles.form__group}>
                    <label>State</label>
                    <input {...register('state')} disabled={!isEditing} placeholder="Maharashtra" />
                  </div>
                  <div className={styles.form__group}>
                    <label>ZIP Code</label>
                    <input {...register('zip')} disabled={!isEditing} placeholder="400001" />
                  </div>
                </div>

                {isEditing && (
                  <Button type="submit" isLoading={isSubmitting}>Save Changes</Button>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { registerUser } from '@/redux/slices/authSlice';
import Button from '@/components/Button/Button';
import toast from 'react-hot-toast';
import styles from './Register.module.scss';

const schema = yup.object({
  name: yup.string().min(2, 'Min 2 characters').required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Min 6 characters').required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Please confirm password'),
});

type FormData = yup.InferType<typeof schema>;

const Register: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useAppSelector((state) => state.auth);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    const result = await dispatch(registerUser({
      name: data.name,
      email: data.email,
      password: data.password,
    }));
    if (registerUser.fulfilled.match(result)) {
      toast.success('Account created successfully!');
      navigate('/');
    }
  };

  return (
    <div className={styles.register}>
      <div className={styles.register__card}>
        <div className={styles.register__header}>
          <Link to="/" className={styles.register__logo}>🛒 Web Application</Link>
          <h1>Create Account</h1>
          <p>Join millions of happy shoppers</p>
        </div>

        {error && <div className={styles.register__error}>{error}</div>}

        <form onSubmit={handleSubmit(onSubmit)} className={styles.register__form}>
          <div className={styles.form__group}>
            <label>Full Name</label>
            <input type="text" placeholder="John Doe" {...register('name')} />
            {errors.name && <span className={styles.form__error}>{errors.name.message}</span>}
          </div>
          <div className={styles.form__group}>
            <label>Email Address</label>
            <input type="email" placeholder="you@example.com" {...register('email')} />
            {errors.email && <span className={styles.form__error}>{errors.email.message}</span>}
          </div>
          <div className={styles.form__group}>
            <label>Password</label>
            <input type="password" placeholder="Min 6 characters" {...register('password')} />
            {errors.password && <span className={styles.form__error}>{errors.password.message}</span>}
          </div>
          <div className={styles.form__group}>
            <label>Confirm Password</label>
            <input type="password" placeholder="Repeat password" {...register('confirmPassword')} />
            {errors.confirmPassword && <span className={styles.form__error}>{errors.confirmPassword.message}</span>}
          </div>
          <Button type="submit" fullWidth isLoading={isLoading} size="lg">
            Create Account
          </Button>
        </form>

        <p className={styles.register__footer}>
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;

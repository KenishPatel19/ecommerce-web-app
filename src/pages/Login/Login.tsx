import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { loginUser } from '@/redux/slices/authSlice';
import Button from '@/components/Button/Button';
import toast from 'react-hot-toast';
import styles from './Login.module.scss';

const schema = yup.object({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Min 6 characters').required('Password is required'),
});

type FormData = yup.InferType<typeof schema>;

const Login: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoading, error } = useAppSelector((state) => state.auth);
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/';

  const { register, handleSubmit, formState: { errors }, setValue } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    const result = await dispatch(loginUser(data));
    if (loginUser.fulfilled.match(result)) {
      toast.success(`Welcome back, ${result.payload.user.name}!`);
      navigate(from, { replace: true });
    }
  };

  const fillDemo = (role: 'admin' | 'user') => {
    if (role === 'admin') {
      setValue('email', 'admin@webapplication.com');
      setValue('password', 'admin123');
    } else {
      setValue('email', 'john@example.com');
      setValue('password', 'john123');
    }
  };

  return (
    <div className={styles.login}>
      <div className={styles.login__card}>
        <div className={styles.login__header}>
          <Link to="/" className={styles.login__logo}>🛒 Web Application</Link>
          <h1>Welcome Back</h1>
          <p>Sign in to your account</p>
        </div>

        {error && <div className={styles.login__error}>{error}</div>}

        <form onSubmit={handleSubmit(onSubmit)} className={styles.login__form}>
          <div className={styles.form__group}>
            <label>Email Address</label>
            <input type="email" placeholder="you@example.com" {...register('email')} />
            {errors.email && <span className={styles.form__error}>{errors.email.message}</span>}
          </div>
          <div className={styles.form__group}>
            <label>Password</label>
            <input type="password" placeholder="••••••••" {...register('password')} />
            {errors.password && <span className={styles.form__error}>{errors.password.message}</span>}
          </div>
          <Button type="submit" fullWidth isLoading={isLoading} size="lg">
            Sign In
          </Button>
        </form>

        <div className={styles.login__demo}>
          <p>Quick Demo Login:</p>
          <div className={styles.login__demo_btns}>
            <button onClick={() => fillDemo('user')}>👤 User Demo</button>
            <button onClick={() => fillDemo('admin')}>⚙️ Admin Demo</button>
          </div>
        </div>

        <p className={styles.login__footer}>
          Don't have an account? <Link to="/register">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

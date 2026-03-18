import { useAppSelector } from './useAppSelector';

export const useAuth = () => {
  const { user, token, isLoading } = useAppSelector((state) => state.auth);
  return {
    user,
    token,
    isLoading,
    isAuthenticated: !!token,
    isAdmin: user?.role === 'admin',
  };
};

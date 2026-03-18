import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { store } from '@/redux/store';
import AppRoutes from '@/routes/AppRoutes';
import '@/styles/index.scss';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: 'var(--card-bg)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              borderRadius: '10px',
              fontSize: '0.9375rem',
              fontWeight: '500',
            },
            success: {
              iconTheme: { primary: '#48bb78', secondary: '#fff' },
            },
            error: {
              iconTheme: { primary: '#fc8181', secondary: '#fff' },
            },
          }}
        />
      </BrowserRouter>
    </Provider>
  );
};

export default App;

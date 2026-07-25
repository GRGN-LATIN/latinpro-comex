import { Navigate, Route, Routes } from 'react-router';

import LoginPage from '@/features/auth/pages/LoginPage';
import DashboardPage from '@/features/dashboard/pages/DashboardPage';
import AppLayout from '@/layouts/AppLayout';
import NotFoundPage from '@/routes/NotFoundPage';
import ProtectedRoute from '@/routes/ProtectedRoute';

/**
 * Mapa de rotas da aplicação.
 *
 * Público:    /login
 * Protegido:  /app  (e tudo abaixo dele)
 */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/app" replace />} />

      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          {/* Features de domínio entram aqui: despachos, embarques, clientes. */}
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

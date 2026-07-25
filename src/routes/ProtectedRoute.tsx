import { Outlet } from 'react-router';

/**
 * Ponto de costura da autenticação.
 *
 * Hoje deixa passar: ainda não existe login. Quando o Supabase Auth entrar, a
 * sessão é lida aqui e a ausência dela redireciona para /login guardando a rota
 * de origem, para voltar a ela depois do login:
 *
 *   const location = useLocation();
 *   const { session, loading } = useAuth();
 *   if (loading) return <TelaDeCarregamento />;
 *   if (!session) return <Navigate to="/login" state={{ from: location }} replace />;
 */
export default function ProtectedRoute() {
  return <Outlet />;
}

import { Outlet } from 'react-router';

/**
 * Moldura das rotas autenticadas (/app/*): header fixo e área de conteúdo.
 */
export default function AppLayout() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <span className="app-brand">Latin Pro Comex</span>
        {/* TODO: links das features e menu do usuário quando houver sessão. */}
        <nav aria-label="Navegação principal" />
      </header>

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}

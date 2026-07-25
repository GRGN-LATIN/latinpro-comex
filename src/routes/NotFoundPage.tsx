import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <main className="page">
      <h1>Página não encontrada</h1>
      <p>O endereço acessado não existe.</p>
      <Link to="/app">Voltar ao início</Link>
    </main>
  );
}

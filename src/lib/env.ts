type RequiredEnvKey = 'VITE_SUPABASE_URL' | 'VITE_SUPABASE_PUBLISHABLE_KEY';

function readRequired(key: RequiredEnvKey): string {
  const value: unknown = import.meta.env[key];

  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(
      `Variável de ambiente ${key} não definida. Copie .env.example para .env.local e preencha.`,
    );
  }

  return value;
}

/**
 * Configuração vinda do ambiente. Falha no carregamento do módulo, não no meio
 * de uma requisição, para o erro aparecer na hora certa.
 */
export const env = {
  supabaseUrl: readRequired('VITE_SUPABASE_URL'),
  supabasePublishableKey: readRequired('VITE_SUPABASE_PUBLISHABLE_KEY'),
} as const;

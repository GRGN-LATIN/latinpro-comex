import { createClient } from '@supabase/supabase-js';

import { env } from './env';

/**
 * Cliente único do Supabase para o browser.
 *
 * Nada consome este módulo ainda — auth e banco entram nos próximos passos.
 * A chave usada aqui é a *publishable* (`sb_publishable_...`), que pode ir para
 * o bundle; a chave secreta nunca deve aparecer no front-end.
 */
export const supabase = createClient(env.supabaseUrl, env.supabasePublishableKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
  readonly VITE_PAYFAST_MERCHANT_ID?: string;
  readonly VITE_PAYFAST_MERCHANT_KEY?: string;
  readonly VITE_PAYFAST_PASSPHRASE?: string;
  readonly VITE_PAYFAST_ENV?: string;
  readonly [key: string]: any;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

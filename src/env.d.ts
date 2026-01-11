interface ImportMetaEnv {
  DB_URL: string;
  DB_USER: string;
  DB_PASS: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

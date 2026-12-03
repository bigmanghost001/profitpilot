(() => {
  const config = window.FIELDNOTE_SUPABASE_CONFIG;
  const hasConfig = config && config.url && config.publishableKey
    && !config.url.startsWith('YOUR_') && !config.publishableKey.startsWith('YOUR_');

  if (hasConfig && window.supabase?.createClient) {
    window.fieldnoteSupabase = window.supabase.createClient(config.url, config.publishableKey);
  }
})();

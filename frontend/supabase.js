(function() {
  const config = window.JENCHE_CONFIG;
  
  if (!config?.SUPABASE_URL || !config?.SUPABASE_ANON_KEY) {
    console.error("Supabase configuration is missing.");
    return;
  }
  
  if (!window.supabase?.createClient) {
    console.error("Supabase client failed to load.");
    return;
  }
  
  window.supabaseClient = window.supabase.createClient(
    config.SUPABASE_URL,
    config.SUPABASE_ANON_KEY
  );
  
  console.log("JENCHE Supabase connected.");
})();

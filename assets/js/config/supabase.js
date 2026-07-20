const SUPABASE_CDN_URL = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";

export const supabaseSettings = window.LMS_SUPABASE_CONFIG || {
  url: "",
  anonKey: ""
};

let supabaseClientPromise;

function loadSupabaseScript() {
  if (window.supabase && window.supabase.createClient) {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const existingScript = document.querySelector('script[data-supabase-sdk="true"]');

    if (existingScript) {
      existingScript.addEventListener("load", resolve, { once: true });
      existingScript.addEventListener("error", reject, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = SUPABASE_CDN_URL;
    script.defer = true;
    script.dataset.supabaseSdk = "true";
    script.addEventListener("load", resolve, { once: true });
    script.addEventListener("error", () => reject(new Error("Failed to load Supabase SDK.")), {
      once: true
    });
    document.head.appendChild(script);
  });
}

export function hasSupabaseCredentials() {
  return Boolean(supabaseSettings.url && supabaseSettings.anonKey);
}

export async function getSupabaseClient() {
  if (!hasSupabaseCredentials()) {
    throw new Error("Supabase is not configured yet.");
  }

  if (!supabaseClientPromise) {
    supabaseClientPromise = loadSupabaseScript().then(() => {
      if (!window.supabase || !window.supabase.createClient) {
        throw new Error("Supabase SDK loaded but client factory is unavailable.");
      }

      return window.supabase.createClient(supabaseSettings.url, supabaseSettings.anonKey);
    });
  }

  return supabaseClientPromise;
}

import { getSupabaseClient, hasSupabaseCredentials } from "../config/supabase.js";

function toAbsoluteUrl(relativePath) {
  return new URL(relativePath, window.location.href).href;
}

function setMessage(form, message, tone = "info") {
  const messageNode = form.querySelector("[data-form-message]");
  if (!messageNode) {
    return;
  }

  messageNode.dataset.tone = tone;
  messageNode.textContent = message;
}

async function handleLogin(formData) {
  if (!hasSupabaseCredentials()) {
    return {
      tone: "info",
      message: "UI is ready. Add your Supabase URL and anon key to enable real sign-in."
    };
  }

  const client = await getSupabaseClient();
  const { error } = await client.auth.signInWithPassword({
    email: formData.get("email"),
    password: formData.get("password")
  });

  if (error) {
    throw error;
  }

  return {
    tone: "success",
    message: "Signed in successfully. You can now load learner data."
  };
}

async function handleRegister(formData) {
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");

  if (password !== confirmPassword) {
    return {
      tone: "error",
      message: "Passwords do not match."
    };
  }

  if (!hasSupabaseCredentials()) {
    return {
      tone: "info",
      message: "UI is ready. Connect Supabase to create real LMS accounts."
    };
  }

  const client = await getSupabaseClient();
  const { error } = await client.auth.signUp({
    email: formData.get("email"),
    password,
    options: {
      data: {
        full_name: formData.get("fullName")
      }
    }
  });

  if (error) {
    throw error;
  }

  return {
    tone: "success",
    message: "Account created. Check your inbox if email confirmation is enabled."
  };
}

async function handleForgotPassword(formData) {
  if (!hasSupabaseCredentials()) {
    return {
      tone: "info",
      message: "UI is ready. Connect Supabase to send real password reset emails."
    };
  }

  const client = await getSupabaseClient();
  const { error } = await client.auth.resetPasswordForEmail(formData.get("email"), {
    redirectTo: toAbsoluteUrl("../login/")
  });

  if (error) {
    throw error;
  }

  return {
    tone: "success",
    message: "Reset link sent. Check your inbox for the next step."
  };
}

async function handleGoogleLogin() {
  if (!hasSupabaseCredentials()) {
    return {
      tone: "info",
      message: "Add Supabase credentials first to enable Google authentication."
    };
  }

  const client = await getSupabaseClient();
  const { error } = await client.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: toAbsoluteUrl("../")
    }
  });

  if (error) {
    throw error;
  }

  return {
    tone: "info",
    message: "Redirecting to Google sign-in..."
  };
}

const handlers = {
  login: handleLogin,
  register: handleRegister,
  "forgot-password": handleForgotPassword
};

export function attachAuthHandlers() {
  const form = document.querySelector("[data-auth-form]");

  if (!form) {
    return;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submitButton = form.querySelector('button[type="submit"]');
    const formType = form.dataset.authForm;
    const handler = handlers[formType];

    if (!handler) {
      return;
    }

    setMessage(form, "Processing...", "info");
    if (submitButton) {
      submitButton.disabled = true;
    }

    try {
      const result = await handler(new FormData(form));
      setMessage(form, result.message, result.tone);
    } catch (error) {
      setMessage(form, error.message || "Something went wrong. Please try again.", "error");
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
      }
    }
  });

  const googleButton = form.querySelector("[data-google-login]");

  if (!googleButton) {
    return;
  }

  googleButton.addEventListener("click", async () => {
    setMessage(form, "Connecting to Google...", "info");
    googleButton.disabled = true;

    try {
      const result = await handleGoogleLogin();
      setMessage(form, result.message, result.tone);
    } catch (error) {
      setMessage(form, error.message || "Google sign-in failed.", "error");
    } finally {
      googleButton.disabled = false;
    }
  });
}

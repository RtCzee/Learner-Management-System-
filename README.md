# Learner-Management-System-

Simple LMS starter built with HTML, CSS, and JavaScript.

## Routes

- `/`
- `/login/`
- `/register/`
- `/forgot-password/`

## Included Components

- `Navbar`
- `AuthLayout`
- `LoginForm`
- `RegisterForm`
- `ForgotPasswordForm`
- `Google Login Button`

## Supabase Integration

Each page defines a global config object before loading its module:

```html
<script>
  window.LMS_SUPABASE_CONFIG = {
    url: "YOUR_SUPABASE_URL",
    anonKey: "YOUR_SUPABASE_ANON_KEY"
  };
</script>
```

Once those values are set, the auth forms will use Supabase for:

- email/password login
- registration
- password reset
- Google OAuth login

## Running Locally

Serve the project with a simple static server so the route folders work correctly.

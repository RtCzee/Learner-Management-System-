import { createGoogleLoginButton } from "./google-login-button.js";

export function createLoginForm() {
  return `
    <p class="muted">Welcome back. Sign in to continue managing learners, classes, and progress.</p>
    <form class="auth-form" data-auth-form="login" novalidate>
      <div class="field">
        <label for="login-email">Email</label>
        <input id="login-email" name="email" type="email" placeholder="name@example.com" required />
      </div>
      <div class="field">
        <label for="login-password">Password</label>
        <input id="login-password" name="password" type="password" placeholder="Enter your password" required />
      </div>
      <div class="form-row">
        <a class="muted" href="../forgot-password/">Forgot password?</a>
        <a class="muted" href="../register/">Need an account?</a>
      </div>
      <button class="button" type="submit">Sign In</button>
      <p class="divider">or</p>
      ${createGoogleLoginButton()}
      <p class="message" data-form-message data-tone="info"></p>
    </form>
  `;
}

export function createRegisterForm() {
  return `
    <p class="muted">Create your admin account and prepare the platform for the first learner records.</p>
    <form class="auth-form" data-auth-form="register" novalidate>
      <div class="field">
        <label for="register-name">Full Name</label>
        <input id="register-name" name="fullName" type="text" placeholder="Jane Doe" required />
      </div>
      <div class="field">
        <label for="register-email">Email</label>
        <input id="register-email" name="email" type="email" placeholder="name@example.com" required />
      </div>
      <div class="field">
        <label for="register-password">Password</label>
        <input id="register-password" name="password" type="password" minlength="8" placeholder="Create a strong password" required />
      </div>
      <div class="field">
        <label for="register-confirm-password">Confirm Password</label>
        <input id="register-confirm-password" name="confirmPassword" type="password" minlength="8" placeholder="Repeat your password" required />
      </div>
      <button class="button" type="submit">Create Account</button>
      <p class="divider">or</p>
      ${createGoogleLoginButton()}
      <p class="message" data-form-message data-tone="info"></p>
    </form>
    <p class="auth-footer">Already have an account? <a href="../login/">Sign in.</a></p>
  `;
}

export function createForgotPasswordForm() {
  return `
    <p class="muted">Enter the email used for your LMS account and we will send a password reset link.</p>
    <form class="auth-form" data-auth-form="forgot-password" novalidate>
      <div class="field">
        <label for="forgot-password-email">Email</label>
        <input id="forgot-password-email" name="email" type="email" placeholder="name@example.com" required />
      </div>
      <button class="button" type="submit">Send Reset Link</button>
      <p class="message" data-form-message data-tone="info"></p>
    </form>
    <p class="auth-footer">Remembered your password? <a href="../login/">Back to login.</a></p>
  `;
}

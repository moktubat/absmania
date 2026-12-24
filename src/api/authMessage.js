const messages = {
  "auth/invalid-credential": "That email and password don't match.",
  "auth/invalid-login-credentials": "That email and password don't match.",
  "auth/wrong-password": "That email and password don't match.",
  "auth/user-not-found": "That email and password don't match.",
  "auth/email-already-in-use": "This email already has an account. Try logging in.",
  "auth/invalid-email": "Enter an email like name@example.com.",
  "auth/too-many-requests": "Too many attempts. Wait a few minutes and try again.",
  "auth/network-request-failed": "No connection. Check your internet and try again.",
  "auth/popup-closed-by-user": "Google sign-in was closed before it finished.",
};

export const authMessage = (error) =>
  messages[error?.code] || error?.message || "Something went wrong. Please try again.";

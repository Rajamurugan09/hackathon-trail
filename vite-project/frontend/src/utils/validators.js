export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validateUsername = (username) => {
  if (!username) return "Username is required";
  if (username.length < 3) return "Username must be at least 3 characters";
  return "";
};

export const validatePassword = (password) => {
  if (!password) return "Password is required";
  if (password.length < 8) return "Min 8 characters required";
  if (!/[A-Z]/.test(password)) return "Add one uppercase letter";
  if (!/[0-9]/.test(password)) return "Add one number";
  return "";
};

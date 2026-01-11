export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

export enum AuthView {
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP',
  FORGOT_PASSWORD = 'FORGOT_PASSWORD',
  VERIFY_OTP = 'VERIFY_OTP',
  RESET_PASSWORD = 'RESET_PASSWORD',
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password?: string; // Optional for social login simulation
}

import { User } from '../types';

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const authService = {
  login: async (email: string, password?: string): Promise<User> => {
    await delay(1000);
    // Mock validation
    if (password && password.length < 6) {
      throw new Error("Password must be at least 6 characters.");
    }
    return {
      id: '1',
      email,
      name: email.split('@')[0],
      avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=2D5A27&color=fff`,
    };
  },

  signup: async (name: string, email: string, password?: string): Promise<User> => {
    await delay(1500);
    return {
      id: '2',
      email,
      name,
      avatar: `https://ui-avatars.com/api/?name=${name}&background=2D5A27&color=fff`,
    };
  },

  googleLogin: async (): Promise<User> => {
    await delay(1000); // Simulate popup and OAuth flow
    return {
      id: '3',
      email: 'user@gmail.com',
      name: 'Google User',
      avatar: 'https://ui-avatars.com/api/?name=Google+User&background=D4AF37&color=fff',
    };
  },

  sendOtp: async (email: string): Promise<void> => {
    await delay(1000);
    console.log(`[Email Service] OTP for ${email} is 123456`);
    // In a real app, this would call an API endpoint that triggers the email service
  },

  verifyOtp: async (email: string, otp: string): Promise<boolean> => {
    await delay(1000);
    return otp === '123456';
  },

  resetPassword: async (password: string): Promise<void> => {
    await delay(1000);
    console.log("Password reset successfully");
  }
};
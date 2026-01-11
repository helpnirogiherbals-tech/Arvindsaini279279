import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import { AuthView } from '../types';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Mail, Lock, User as UserIcon, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';

export const AuthPage: React.FC = () => {
  const { login, setLoading, isLoading } = useAuth();
  const [view, setView] = useState<AuthView>(AuthView.LOGIN);
  const [error, setError] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');
  
  // Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [otp, setOtp] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const clearErrors = () => {
    setError('');
    setSuccessMsg('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    clearErrors();
    setLoading(true);
    try {
      const user = await authService.login(email, password);
      login(user);
    } catch (err: any) {
      setError(err.message || 'Login failed');
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    clearErrors();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      const user = await authService.signup(name, email, password);
      login(user);
    } catch (err: any) {
      setError(err.message || 'Signup failed');
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    clearErrors();
    setLoading(true);
    try {
      const user = await authService.googleLogin();
      login(user);
    } catch (err: any) {
      setError('Google login failed');
      setLoading(false);
    }
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    clearErrors();
    setLoading(true);
    try {
      await authService.sendOtp(email);
      setSuccessMsg(`OTP sent to ${email}`);
      setView(AuthView.VERIFY_OTP);
    } catch (err) {
      setError('Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    clearErrors();
    setLoading(true);
    try {
      const isValid = await authService.verifyOtp(email, otp);
      if (isValid) {
        setSuccessMsg('OTP Verified');
        setView(AuthView.RESET_PASSWORD);
      } else {
        setError('Invalid OTP');
      }
    } catch (err) {
      setError('Verification failed');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    clearErrors();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await authService.resetPassword(password);
      setSuccessMsg('Password reset successfully. Please login.');
      setTimeout(() => setView(AuthView.LOGIN), 2000);
    } catch (err) {
      setError('Reset failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-stone-50">
      <div className="w-full max-w-md space-y-8 bg-white p-8 rounded-2xl shadow-xl border border-stone-100">
        
        {/* Header Section */}
        <div className="text-center">
          <h2 className="mt-2 text-3xl font-serif font-bold tracking-tight text-primary">
            {view === AuthView.LOGIN && 'Welcome Back'}
            {view === AuthView.SIGNUP && 'Join Nirogi Herbals'}
            {(view === AuthView.FORGOT_PASSWORD || view === AuthView.VERIFY_OTP || view === AuthView.RESET_PASSWORD) && 'Reset Password'}
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            {view === AuthView.LOGIN && 'Sign in to access your personalized Ayurvedic care.'}
            {view === AuthView.SIGNUP && 'Begin your journey to holistic wellness today.'}
            {view === AuthView.FORGOT_PASSWORD && 'Enter your email to receive a verification code.'}
          </p>
        </div>

        {/* Error/Success Messages */}
        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm flex items-center gap-2">
            <AlertCircle className="h-4 w-4" /> {error}
          </div>
        )}
        {successMsg && (
          <div className="bg-green-50 text-primary p-3 rounded-lg text-sm flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" /> {successMsg}
          </div>
        )}

        {/* FORMS */}
        
        {/* LOGIN FORM */}
        {view === AuthView.LOGIN && (
          <form className="mt-8 space-y-6" onSubmit={handleLogin}>
            <div className="space-y-4">
              <Input
                label="Email address"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<Mail className="h-5 w-5" />}
              />
              <div className="space-y-1">
                <Input
                  label="Password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  icon={<Lock className="h-5 w-5" />}
                />
                <div className="flex justify-end">
                   <button 
                     type="button"
                     onClick={() => { clearErrors(); setView(AuthView.FORGOT_PASSWORD); }} 
                     className="text-xs font-medium text-primary hover:text-primary-dark"
                   >
                     Forgot password?
                   </button>
                </div>
              </div>
            </div>

            <Button type="submit" fullWidth isLoading={isLoading}>
              Sign in
            </Button>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-gray-500">Or continue with</span>
              </div>
            </div>

            <Button type="button" variant="outline" fullWidth onClick={handleGoogleLogin} disabled={isLoading}>
              <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Google
            </Button>

            <div className="text-center text-sm text-gray-600">
               Don't have an account?{' '}
               <button onClick={() => { clearErrors(); setView(AuthView.SIGNUP); }} className="font-medium text-primary hover:text-primary-dark">
                 Sign up
               </button>
            </div>
          </form>
        )}

        {/* SIGNUP FORM */}
        {view === AuthView.SIGNUP && (
          <form className="mt-8 space-y-6" onSubmit={handleSignup}>
             <div className="space-y-4">
              <Input
                label="Full Name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                icon={<UserIcon className="h-5 w-5" />}
              />
              <Input
                label="Email address"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<Mail className="h-5 w-5" />}
              />
              <Input
                label="Password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={<Lock className="h-5 w-5" />}
              />
              <Input
                label="Confirm Password"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                icon={<Lock className="h-5 w-5" />}
              />
            </div>

            <Button type="submit" fullWidth isLoading={isLoading}>
              Create Account
            </Button>

            <div className="text-center text-sm text-gray-600">
               Already have an account?{' '}
               <button onClick={() => { clearErrors(); setView(AuthView.LOGIN); }} className="font-medium text-primary hover:text-primary-dark">
                 Sign in
               </button>
            </div>
          </form>
        )}

        {/* FORGOT PASSWORD FORM */}
        {view === AuthView.FORGOT_PASSWORD && (
          <form className="mt-8 space-y-6" onSubmit={handleSendOtp}>
             <div className="space-y-4">
              <Input
                label="Email address"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<Mail className="h-5 w-5" />}
              />
            </div>
            <Button type="submit" fullWidth isLoading={isLoading}>
              Send OTP
            </Button>
            <div className="text-center">
              <button onClick={() => { clearErrors(); setView(AuthView.LOGIN); }} className="flex items-center justify-center w-full text-sm text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-4 w-4 mr-1" /> Back to Login
              </button>
            </div>
          </form>
        )}

        {/* VERIFY OTP FORM */}
        {view === AuthView.VERIFY_OTP && (
          <form className="mt-8 space-y-6" onSubmit={handleVerifyOtp}>
             <div className="space-y-4">
              <div className="text-center mb-4">
                <span className="text-sm text-gray-500">We sent a 6-digit code to <span className="font-semibold text-gray-700">{email}</span></span>
              </div>
              <Input
                label="Enter OTP (Use 123456)"
                type="text"
                required
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="text-center tracking-widest"
              />
            </div>
            <Button type="submit" fullWidth isLoading={isLoading}>
              Verify Code
            </Button>
             <div className="text-center">
              <button type="button" onClick={() => { clearErrors(); setView(AuthView.FORGOT_PASSWORD); }} className="text-sm text-primary hover:text-primary-dark">
                Resend Code
              </button>
            </div>
          </form>
        )}

        {/* RESET PASSWORD FORM */}
        {view === AuthView.RESET_PASSWORD && (
          <form className="mt-8 space-y-6" onSubmit={handleResetPassword}>
             <div className="space-y-4">
              <Input
                label="New Password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={<Lock className="h-5 w-5" />}
              />
              <Input
                label="Confirm New Password"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                icon={<Lock className="h-5 w-5" />}
              />
            </div>
            <Button type="submit" fullWidth isLoading={isLoading}>
              Reset Password
            </Button>
          </form>
        )}

      </div>
    </div>
  );
};
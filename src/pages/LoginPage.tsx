import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Wallet } from 'lucide-react';
import { setSession } from '@/app/session/sessionContoller';
import { login, register } from '@/app/service/auth/authService';
import type { LoginRequest, RegisterRequest } from '@/app/types/auth';

export function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      const loginRequest: LoginRequest = {
        identifier: email,
        password: password,
      }
      const res = await login(loginRequest);
      setSession(res.accessToken, res.refreshToken);
      navigate('/dashboard');
    } else {
      const registerRequest: RegisterRequest = {
        username: email.split('@')[0],
        displayName: name,
        email: email,
        phoneNumber: phoneNumber,
        password: password,
      }
      await register(registerRequest);
      const loginRequest: LoginRequest = {
        identifier: email,
        password: password,
      }
      const res = await login(loginRequest);
      setSession(res.accessToken, res.refreshToken);
      navigate('/dashboard');
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Left side - Decorative */}
      <div className="hidden lg:flex w-1/2 bg-blue-600 p-12 flex-col justify-between">
        <div className="flex items-center gap-3 text-white">
          <Wallet size={32} />
          <span className="text-2xl font-bold">WalletApp</span>
        </div>
        <div className="text-white space-y-6">
          <h1 className="text-5xl font-bold leading-tight">
            Manage your finances<br />with seamless ease.
          </h1>
          <p className="text-blue-100 text-lg">
            Join millions of users who trust us with their daily transactions.
          </p>
        </div>
        <div className="text-blue-200 text-sm">
          &copy; 2026 WalletApp. All rights reserved.
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8 bg-white p-8 rounded-2xl shadow-xl">
          <div className="text-center space-y-2">
            <div className="lg:hidden flex justify-center mb-6 text-blue-600">
              <Wallet size={48} />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">
              {isLogin ? 'Welcome back' : 'Create an account'}
            </h2>
            <p className="text-gray-500">
              {isLogin
                ? 'Please enter your details to sign in.'
                : 'Enter your details to get started.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 mt-8">
            {!isLogin && (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Full Name</label>
                  <InputText
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Phone Number</label>
                  <InputText
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="9876543210"
                    required
                  />
                </div>
              </>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Email</label>
              <InputText
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Password</label>
              <Password
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full"
                inputClassName="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                toggleMask
                feedback={!isLogin}
                placeholder="••••••••"
                required
              />
            </div>

            {isLogin && (
              <div className="flex justify-end">
                <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-500">
                  Forgot password?
                </a>
              </div>
            )}

            <Button
              label={isLogin ? 'Sign In' : 'Sign Up'}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 border-none rounded-lg font-medium text-white transition-colors"
              type="submit"
            />
          </form>

          <div className="text-center">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-gray-600 hover:text-blue-600 font-medium transition-colors"
            >
              {isLogin
                ? "Don't have an account? Sign up"
                : 'Already have an account? Sign in'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

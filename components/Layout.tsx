import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Leaf, User, LogOut, ShoppingBag } from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center gap-2">
                <Leaf className="h-8 w-8 text-primary" />
                <span className="font-serif text-2xl font-bold text-primary tracking-tight">Nirogi Herbals</span>
              </div>
              <div className="hidden sm:ml-10 sm:flex sm:space-x-8">
                <a href="#" className="border-primary text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                  Home
                </a>
                <a href="#" className="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                  Shop
                </a>
                <a href="#" className="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                  AI Doctor
                </a>
              </div>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:items-center sm:gap-4">
               {user ? (
                 <div className="flex items-center gap-4">
                    <button className="text-gray-500 hover:text-primary">
                      <ShoppingBag className="h-6 w-6" />
                    </button>
                    <div className="flex items-center gap-2">
                      <img src={user.avatar} alt={user.name} className="h-8 w-8 rounded-full border border-gray-200" />
                      <span className="text-sm font-medium text-gray-700">{user.name}</span>
                    </div>
                    <button onClick={logout} className="text-gray-500 hover:text-red-600">
                      <LogOut className="h-5 w-5" />
                    </button>
                 </div>
               ) : (
                 <button className="text-primary font-medium hover:text-primary-dark">Sign In</button>
               )}
            </div>
            <div className="-mr-2 flex items-center sm:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
              >
                {isMenuOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="sm:hidden bg-white border-b border-gray-200">
            <div className="pt-2 pb-3 space-y-1">
              <a href="#" className="bg-primary/5 border-primary text-primary block pl-3 pr-4 py-2 border-l-4 text-base font-medium">Home</a>
              <a href="#" className="border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700 block pl-3 pr-4 py-2 border-l-4 text-base font-medium">Shop</a>
              <a href="#" className="border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700 block pl-3 pr-4 py-2 border-l-4 text-base font-medium">AI Doctor</a>
            </div>
            <div className="pt-4 pb-4 border-t border-gray-200">
              {user ? (
                <div className="flex items-center px-4">
                  <div className="flex-shrink-0">
                    <img className="h-10 w-10 rounded-full" src={user.avatar} alt="" />
                  </div>
                  <div className="ml-3">
                    <div className="text-base font-medium text-gray-800">{user.name}</div>
                    <div className="text-sm font-medium text-gray-500">{user.email}</div>
                  </div>
                  <button onClick={logout} className="ml-auto flex-shrink-0 p-1 rounded-full text-gray-400 hover:text-gray-500">
                    <LogOut className="h-6 w-6" />
                  </button>
                </div>
              ) : (
                 <div className="px-4">
                    <p className="text-center text-sm text-gray-500">Sign in to access your account</p>
                 </div>
              )}
            </div>
          </div>
        )}
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-primary text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="md:flex md:justify-between">
              <div className="mb-6 md:mb-0">
                 <div className="flex items-center gap-2 mb-4">
                    <Leaf className="h-6 w-6 text-secondary" />
                    <span className="font-serif text-xl font-bold">Nirogi Herbals</span>
                 </div>
                 <p className="text-primary-100 text-sm max-w-xs">Ancient wisdom meets modern science. Premium Ayurvedic care for the digital age.</p>
              </div>
              <div className="grid grid-cols-2 gap-8 sm:gap-16">
                 <div>
                    <h3 className="text-sm font-semibold text-secondary uppercase tracking-wider">Legal</h3>
                    <ul className="mt-4 space-y-4">
                       <li><a href="#" className="text-base text-gray-300 hover:text-white">Privacy</a></li>
                       <li><a href="#" className="text-base text-gray-300 hover:text-white">Terms</a></li>
                    </ul>
                 </div>
                 <div>
                    <h3 className="text-sm font-semibold text-secondary uppercase tracking-wider">Contact</h3>
                    <ul className="mt-4 space-y-4">
                       <li className="text-base text-gray-300">+91 7597401936</li>
                       <li><a href="#" className="text-base text-gray-300 hover:text-white">support@nirogi.com</a></li>
                    </ul>
                 </div>
              </div>
           </div>
           <div className="mt-8 border-t border-white/10 pt-8 text-center md:text-left">
              <p className="text-sm text-gray-400">&copy; 2024 Nirogi Herbals. All rights reserved.</p>
           </div>
        </div>
      </footer>
    </div>
  );
};
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { Sparkles, Calendar, ShoppingBag, ArrowRight } from 'lucide-react';

export const HomePage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <div className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <img
            className="w-full h-full object-cover opacity-20"
            src="https://picsum.photos/1920/1080"
            alt="Ayurvedic herbs"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-serif font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl mb-6">
            Nirogi Herbals
          </h1>
          <p className="mt-2 text-xl text-primary-100 max-w-2xl font-light">
            {user ? `Welcome back, ${user.name}.` : 'Ancient Wisdom, Modern Wellness.'}
            <br />
            Experience the purity of nature with our AI-driven Ayurvedic care.
          </p>
          <div className="mt-10 flex gap-4">
            <Button variant="secondary" className="px-8 py-4 text-base">
              Shop Now
            </Button>
            <Button variant="outline" className="px-8 py-4 text-base border-white text-white hover:bg-white/10 hover:text-white">
              Consult AI Doctor
            </Button>
          </div>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white rounded-xl shadow-md p-8 border border-stone-100 hover:shadow-xl transition-shadow duration-300">
            <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-serif font-bold text-gray-900 mb-3">AI Skin Doctor</h3>
            <p className="text-gray-600 mb-4">Upload a photo and get instant Ayurvedic analysis and personalized herbal recommendations for your skin type.</p>
            <a href="#" className="text-primary font-medium inline-flex items-center hover:text-primary-dark">
              Start Analysis <ArrowRight className="h-4 w-4 ml-1" />
            </a>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl shadow-md p-8 border border-stone-100 hover:shadow-xl transition-shadow duration-300">
            <div className="h-12 w-12 bg-yellow-100 rounded-full flex items-center justify-center mb-6">
              <Calendar className="h-6 w-6 text-yellow-700" />
            </div>
            <h3 className="text-xl font-serif font-bold text-gray-900 mb-3">Smart Refills</h3>
            <p className="text-gray-600 mb-4">Never run out of your essential supplements. Our AI predicts when you need a refill and automates the process.</p>
            <a href="#" className="text-primary font-medium inline-flex items-center hover:text-primary-dark">
              Manage Subscription <ArrowRight className="h-4 w-4 ml-1" />
            </a>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-xl shadow-md p-8 border border-stone-100 hover:shadow-xl transition-shadow duration-300">
            <div className="h-12 w-12 bg-stone-100 rounded-full flex items-center justify-center mb-6">
              <ShoppingBag className="h-6 w-6 text-stone-700" />
            </div>
            <h3 className="text-xl font-serif font-bold text-gray-900 mb-3">Premium Store</h3>
            <p className="text-gray-600 mb-4">Explore our curated collection of ethically sourced, high-potency Ayurvedic herbs and oils.</p>
            <a href="#" className="text-primary font-medium inline-flex items-center hover:text-primary-dark">
              Browse Store <ArrowRight className="h-4 w-4 ml-1" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
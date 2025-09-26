import React from 'react';
import { TrendingUp, Zap } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-surface border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-text-primary">SwiftRate</h1>
              <p className="text-xs text-text-secondary hidden sm:block">Real-time currency exchange</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <a href="#converter" className="text-text-secondary hover:text-primary transition-colors duration-200">
              Converter
            </a>
            <a href="#rates" className="text-text-secondary hover:text-primary transition-colors duration-200">
              Live Rates
            </a>
            <a href="#api" className="text-text-secondary hover:text-primary transition-colors duration-200">
              API
            </a>
          </div>

          {/* Status Indicator */}
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span className="text-sm text-text-secondary hidden sm:inline">Live</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
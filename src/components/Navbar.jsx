import React, { useState } from 'react'
import { Menu, X, User, LogOut } from 'lucide-react'
import Button from './Button'

const Navbar = ({ user, onLogin, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showLoginForm, setShowLoginForm] = useState(false)
  const [email, setEmail] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    if (email.trim()) {
      onLogin(email.trim())
      setEmail('')
      setShowLoginForm(false)
    }
  }

  return (
    <>
      <nav className="bg-surface shadow-card relative z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SR</span>
              </div>
              <span className="text-xl font-bold text-text-primary">SwiftRate</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <a href="#converter" className="text-text-secondary hover:text-primary transition-colors">
                Converter
              </a>
              <a href="#rates" className="text-text-secondary hover:text-primary transition-colors">
                Live Rates
              </a>
              <a href="#api" className="text-text-secondary hover:text-primary transition-colors">
                API
              </a>
              <a href="#pricing" className="text-text-secondary hover:text-primary transition-colors">
                Pricing
              </a>
              
              {user ? (
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2 text-sm">
                    <User className="w-4 h-4" />
                    <span className="text-text-secondary">{user.email}</span>
                    <span className="bg-primary text-white px-2 py-1 rounded text-xs capitalize">
                      {user.planTier}
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={onLogout}
                  >
                    <LogOut className="w-4 h-4 mr-1" />
                    Sign Out
                  </Button>
                </div>
              ) : (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setShowLoginForm(true)}
                >
                  Sign In
                </Button>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-text-secondary hover:text-primary transition-colors"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-surface shadow-card border-t animate-slide-up">
            <div className="px-4 py-4 space-y-4">
              <a href="#converter" className="block text-text-secondary hover:text-primary transition-colors">
                Converter
              </a>
              <a href="#rates" className="block text-text-secondary hover:text-primary transition-colors">
                Live Rates
              </a>
              <a href="#api" className="block text-text-secondary hover:text-primary transition-colors">
                API
              </a>
              <a href="#pricing" className="block text-text-secondary hover:text-primary transition-colors">
                Pricing
              </a>
              
              <div className="pt-4 border-t">
                {user ? (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-sm">
                      <User className="w-4 h-4" />
                      <span className="text-text-secondary">{user.email}</span>
                      <span className="bg-primary text-white px-2 py-1 rounded text-xs capitalize">
                        {user.planTier}
                      </span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={onLogout}
                      className="w-full"
                    >
                      <LogOut className="w-4 h-4 mr-1" />
                      Sign Out
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setShowLoginForm(true)}
                    className="w-full"
                  >
                    Sign In
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Login Modal */}
      {showLoginForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-lg shadow-card p-6 w-full max-w-md animate-fade-in">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-text-primary">Sign In</h2>
              <button
                onClick={() => setShowLoginForm(false)}
                className="text-text-secondary hover:text-primary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter your email"
                  required
                />
              </div>
              
              <Button type="submit" variant="primary" className="w-full">
                Sign In
              </Button>
              
              <p className="text-xs text-text-secondary text-center">
                No password required. We'll create your account automatically.
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar
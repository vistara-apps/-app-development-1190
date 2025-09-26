import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import ConversionForm from './components/ConversionForm'
import RateDisplay from './components/RateDisplay'
import DataTable from './components/DataTable'
import Alert from './components/Alert'
import { CurrencyService } from './services/CurrencyService'
import { UserService } from './services/UserService'

function App() {
  const [user, setUser] = useState(null)
  const [rates, setRates] = useState({})
  const [conversionResult, setConversionResult] = useState(null)
  const [popularRates, setPopularRates] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  useEffect(() => {
    // Load user from localStorage
    const savedUser = UserService.getCurrentUser()
    if (savedUser) {
      setUser(savedUser)
    }
    loadPopularRates()
  }, [])

  const loadPopularRates = async () => {
    try {
      const popularCurrencies = ['EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF']
      const ratesData = await CurrencyService.getExchangeRates('USD', popularCurrencies)
      
      const formattedRates = Object.entries(ratesData.conversion_rates || {})
        .filter(([currency]) => popularCurrencies.includes(currency))
        .map(([currency, rate]) => ({
          currency,
          rate: parseFloat(rate).toFixed(4),
          change: (Math.random() - 0.5) * 0.02, // Mock change data
          timestamp: new Date().toISOString()
        }))
      
      setPopularRates(formattedRates)
      setRates(ratesData.conversion_rates || {})
    } catch (err) {
      console.error('Failed to load popular rates:', err)
    }
  }

  const handleConversion = async (fromCurrency, toCurrency, amount) => {
    setLoading(true)
    setError(null)
    
    try {
      // Check rate limits for current user
      if (user && !UserService.checkRateLimit(user.userId)) {
        throw new Error('Rate limit exceeded. Please upgrade your plan or wait.')
      }

      const result = await CurrencyService.convertCurrency(fromCurrency, toCurrency, amount)
      
      setConversionResult({
        from: fromCurrency,
        to: toCurrency,
        amount: amount,
        result: result.convertedAmount,
        rate: result.rate,
        timestamp: new Date().toISOString(),
        provider: result.provider
      })

      // Update user request count
      if (user) {
        UserService.incrementRequestCount(user.userId)
        setUser(UserService.getCurrentUser())
      }

      setSuccess('Conversion completed successfully!')
      setTimeout(() => setSuccess(null), 3000)
    } catch (err) {
      setError(err.message)
      setTimeout(() => setError(null), 5000)
    } finally {
      setLoading(false)
    }
  }

  const handleBulkConversion = async (fromCurrency, toCurrencies, amount) => {
    setLoading(true)
    setError(null)
    
    try {
      if (user && !UserService.checkRateLimit(user.userId, toCurrencies.length)) {
        throw new Error('Rate limit exceeded for bulk conversion. Please upgrade your plan.')
      }

      const results = await CurrencyService.bulkConvert(fromCurrency, toCurrencies, amount)
      
      setConversionResult({
        from: fromCurrency,
        amount: amount,
        bulkResults: results,
        timestamp: new Date().toISOString()
      })

      if (user) {
        UserService.incrementRequestCount(user.userId, toCurrencies.length)
        setUser(UserService.getCurrentUser())
      }

      setSuccess(`Bulk conversion completed for ${toCurrencies.length} currencies!`)
      setTimeout(() => setSuccess(null), 3000)
    } catch (err) {
      setError(err.message)
      setTimeout(() => setError(null), 5000)
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = (email, planTier = 'free') => {
    const userData = UserService.createUser(email, planTier)
    setUser(userData)
    setSuccess('Successfully signed in!')
    setTimeout(() => setSuccess(null), 3000)
  }

  const handleLogout = () => {
    UserService.logout()
    setUser(null)
    setSuccess('Successfully signed out!')
    setTimeout(() => setSuccess(null), 3000)
  }

  return (
    <div className="min-h-screen bg-bg">
      <Navbar 
        user={user} 
        onLogin={handleLogin} 
        onLogout={handleLogout}
      />
      
      <main className="max-w-6xl mx-auto px-4 py-8">
        {error && (
          <Alert type="error" message={error} className="mb-6" />
        )}
        
        {success && (
          <Alert type="success" message={success} className="mb-6" />
        )}

        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-text-primary mb-4">
            Swift<span className="text-primary">Rate</span>
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Real-time currency exchange rates, instantly accessible. 
            Get accurate conversions and historical data for informed financial decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="space-y-6">
            <ConversionForm 
              onConvert={handleConversion}
              onBulkConvert={handleBulkConversion}
              loading={loading}
              user={user}
            />
            
            {conversionResult && (
              <RateDisplay 
                result={conversionResult}
                variant={conversionResult.bulkResults ? "bulk" : "single"}
              />
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-surface rounded-lg shadow-card p-6">
              <h2 className="text-2xl font-semibold text-text-primary mb-4">
                Popular Exchange Rates
              </h2>
              <DataTable 
                data={popularRates}
                variant="basic"
              />
            </div>

            {user && (
              <div className="bg-surface rounded-lg shadow-card p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">
                  Usage Statistics
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Plan:</span>
                    <span className="font-medium capitalize">{user.planTier}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Requests Used:</span>
                    <span className="font-medium">{user.requestCount}/{user.requestLimit}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(user.requestCount / user.requestLimit) * 100}%` }}
                    ></div>
                  </div>
                  {user.planTier === 'free' && user.requestCount > user.requestLimit * 0.8 && (
                    <p className="text-sm text-accent">
                      Consider upgrading to Pro for unlimited requests!
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-surface rounded-lg shadow-card p-8 mb-12">
          <h2 className="text-2xl font-semibold text-text-primary mb-8 text-center">
            Why Choose SwiftRate?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-white font-bold">⚡</span>
              </div>
              <h3 className="font-semibold text-text-primary mb-2">Real-time Rates</h3>
              <p className="text-sm text-text-secondary">Get the most current exchange rates updated every minute</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-white font-bold">🛡️</span>
              </div>
              <h3 className="font-semibold text-text-primary mb-2">High Availability</h3>
              <p className="text-sm text-text-secondary">99.9% uptime with automatic fallback providers</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-white font-bold">🔧</span>
              </div>
              <h3 className="font-semibold text-text-primary mb-2">Developer API</h3>
              <p className="text-sm text-text-secondary">Easy integration with REST API and SDKs</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-white font-bold">📊</span>
              </div>
              <h3 className="font-semibold text-text-primary mb-2">Bulk Conversion</h3>
              <p className="text-sm text-text-secondary">Convert multiple currencies at once for efficiency</p>
            </div>
          </div>
        </div>

        {/* Pricing Section */}
        <div className="bg-surface rounded-lg shadow-card p-8">
          <h2 className="text-2xl font-semibold text-text-primary mb-8 text-center">
            Choose Your Plan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-6 text-center">
              <h3 className="text-lg font-semibold text-text-primary mb-2">Free</h3>
              <p className="text-3xl font-bold text-primary mb-4">$0<span className="text-base font-normal">/mo</span></p>
              <ul className="text-sm text-text-secondary space-y-2 mb-6">
                <li>• 100 requests/month</li>
                <li>• Basic currency conversion</li>
                <li>• Standard support</li>
              </ul>
              {!user || user.planTier === 'free' ? (
                <div className="text-sm text-accent">Current Plan</div>
              ) : (
                <button className="w-full py-2 px-4 border border-primary text-primary rounded-md hover:bg-primary hover:text-white transition-colors">
                  Downgrade
                </button>
              )}
            </div>
            
            <div className="border-2 border-primary rounded-lg p-6 text-center relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white px-3 py-1 rounded-full text-sm">
                Popular
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Pro</h3>
              <p className="text-3xl font-bold text-primary mb-4">$15<span className="text-base font-normal">/mo</span></p>
              <ul className="text-sm text-text-secondary space-y-2 mb-6">
                <li>• 10,000 requests/month</li>
                <li>• Historical data access</li>
                <li>• Bulk conversion</li>
                <li>• Priority support</li>
              </ul>
              {user?.planTier === 'pro' ? (
                <div className="text-sm text-accent">Current Plan</div>
              ) : (
                <button 
                  onClick={() => user && setUser({...user, planTier: 'pro', requestLimit: 10000})}
                  className="w-full py-2 px-4 bg-primary text-white rounded-md hover:bg-blue-600 transition-colors"
                >
                  Upgrade to Pro
                </button>
              )}
            </div>
            
            <div className="border border-gray-200 rounded-lg p-6 text-center">
              <h3 className="text-lg font-semibold text-text-primary mb-2">Enterprise</h3>
              <p className="text-3xl font-bold text-primary mb-4">Custom</p>
              <ul className="text-sm text-text-secondary space-y-2 mb-6">
                <li>• Unlimited requests</li>
                <li>• Custom integrations</li>
                <li>• Dedicated support</li>
                <li>• SLA guarantees</li>
              </ul>
              <button className="w-full py-2 px-4 border border-primary text-primary rounded-md hover:bg-primary hover:text-white transition-colors">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
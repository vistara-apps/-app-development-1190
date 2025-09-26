import React, { useState, useEffect } from 'react';
import { TrendingUp, ArrowRightLeft, Code, BarChart3 } from 'lucide-react';
import Navbar from './components/Navbar';
import ConversionForm from './components/ConversionForm';
import RateDisplay from './components/RateDisplay';
import DataTable from './components/DataTable';
import ApiDocumentation from './components/ApiDocumentation';
import Button from './components/Button';
import { fetchExchangeRates, SUPPORTED_CURRENCIES } from './services/currencyApi';

function App() {
  const [activeTab, setActiveTab] = useState('converter');
  const [ratesData, setRatesData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Load initial data for table view
  useEffect(() => {
    if (activeTab === 'rates') {
      loadTableData();
    }
  }, [activeTab]);

  const loadTableData = async () => {
    setLoading(true);
    try {
      const data = await fetchExchangeRates('USD');
      const tableData = Object.entries(data.rates)
        .filter(([currency]) => currency !== 'USD')
        .map(([currency, rate]) => ({
          currency,
          rate,
          change: null, // Placeholder for future implementation
        }));
      setRatesData(tableData);
    } catch (error) {
      console.error('Failed to load table data:', error);
      setRatesData([]);
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'converter', name: 'Converter', icon: ArrowRightLeft },
    { id: 'rates', name: 'Live Rates', icon: TrendingUp },
    { id: 'table', name: 'Rate Table', icon: BarChart3 },
    { id: 'api', name: 'API Docs', icon: Code },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'converter':
        return (
          <div className="space-y-8">
            <ConversionForm variant="single" />
            <RateDisplay variant="single" />
          </div>
        );
      case 'rates':
        return <RateDisplay variant="historical" />;
      case 'table':
        return <DataTable variant="paginated" data={ratesData || []} loading={loading} />;
      case 'api':
        return <ApiDocumentation />;
      default:
        return <ConversionForm variant="single" />;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary to-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">
            Real-time Currency Exchange
          </h1>
          <p className="text-xl mb-8 opacity-90 animate-slide-up max-w-2xl mx-auto">
            Get accurate, up-to-the-minute exchange rates with high availability and developer-friendly APIs
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Button 
              size="lg" 
              variant="accent"
              onClick={() => setActiveTab('converter')}
              className="w-full sm:w-auto"
            >
              Start Converting
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => setActiveTab('api')}
              className="w-full sm:w-auto bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              View API Docs
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-surface border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4">
          <nav className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {renderTabContent()}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-200 mt-16">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold text-text-primary">SwiftRate</span>
              </div>
              <p className="text-text-secondary mb-4 max-w-md">
                Real-time currency exchange rates, instantly accessible. Built for developers and businesses who need reliable financial data.
              </p>
              <p className="text-xs text-text-secondary">
                © 2024 SwiftRate. All rights reserved.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-text-primary mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><a href="#" className="hover:text-primary transition-colors duration-200">Currency Converter</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-200">Live Rates</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-200">Historical Data</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-200">API Access</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-text-primary mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><a href="#" className="hover:text-primary transition-colors duration-200">Documentation</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-200">API Reference</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-200">Contact Support</a></li>
                <li><a href="#" className="hover:text-primary transition-colors duration-200">Status Page</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
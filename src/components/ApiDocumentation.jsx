import React, { useState } from 'react';
import { Code, Copy, ExternalLink, Key, Zap } from 'lucide-react';
import Button from './Button';
import Alert from './Alert';

const ApiDocumentation = () => {
  const [copiedEndpoint, setCopiedEndpoint] = useState(null);

  const copyToClipboard = (text, endpoint) => {
    navigator.clipboard.writeText(text);
    setCopiedEndpoint(endpoint);
    setTimeout(() => setCopiedEndpoint(null), 2000);
  };

  const endpoints = [
    {
      name: 'Get Latest Rates',
      method: 'GET',
      path: '/api/rates/latest',
      description: 'Fetch real-time exchange rates for all supported currencies',
      example: `curl -X GET "https://api.swiftrate.com/v1/rates/latest?base=USD" \\
  -H "Authorization: Bearer YOUR_API_KEY"`,
      response: `{
  "success": true,
  "timestamp": 1699123456789,
  "base": "USD",
  "rates": {
    "EUR": 0.8456,
    "GBP": 0.7834,
    "JPY": 110.25,
    "CAD": 1.2456
  },
  "provider": "SwiftRate"
}`
    },
    {
      name: 'Convert Currency',
      method: 'POST',
      path: '/api/convert',
      description: 'Convert an amount from one currency to another',
      example: `curl -X POST "https://api.swiftrate.com/v1/convert" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "from": "USD",
    "to": "EUR", 
    "amount": 100
  }'`,
      response: `{
  "success": true,
  "query": {
    "from": "USD",
    "to": "EUR",
    "amount": 100
  },
  "result": 84.56,
  "rate": 0.8456,
  "timestamp": 1699123456789
}`
    },
    {
      name: 'Historical Rates',
      method: 'GET',
      path: '/api/rates/historical',
      description: 'Get historical exchange rates for a specific date',
      example: `curl -X GET "https://api.swiftrate.com/v1/rates/historical?date=2023-10-01&base=USD" \\
  -H "Authorization: Bearer YOUR_API_KEY"`,
      response: `{
  "success": true,
  "historical": true,
  "date": "2023-10-01",
  "base": "USD",
  "rates": {
    "EUR": 0.8423,
    "GBP": 0.7812,
    "JPY": 109.87
  }
}`
    }
  ];

  const sdkExamples = {
    javascript: `// npm install swiftrate-js
import SwiftRate from 'swiftrate-js';

const client = new SwiftRate('YOUR_API_KEY');

// Get latest rates
const rates = await client.getLatestRates('USD');

// Convert currency
const conversion = await client.convert('USD', 'EUR', 100);

// Get historical rates
const historical = await client.getHistoricalRates('2023-10-01', 'USD');`,

    python: `# pip install swiftrate-python
from swiftrate import SwiftRateClient

client = SwiftRateClient('YOUR_API_KEY')

# Get latest rates
rates = client.get_latest_rates('USD')

# Convert currency
conversion = client.convert('USD', 'EUR', 100)

# Get historical rates
historical = client.get_historical_rates('2023-10-01', 'USD')`,

    node: `// npm install swiftrate-node
const SwiftRate = require('swiftrate-node');

const client = new SwiftRate('YOUR_API_KEY');

// Get latest rates
client.getLatestRates('USD')
  .then(rates => console.log(rates))
  .catch(err => console.error(err));

// Convert currency
client.convert('USD', 'EUR', 100)
  .then(result => console.log(result));`
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
            <Code className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-text-primary">Developer API</h2>
            <p className="text-text-secondary">Integrate real-time currency data into your applications</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div className="text-center">
            <Zap className="w-8 h-8 text-accent mx-auto mb-2" />
            <h3 className="font-semibold text-text-primary">Real-time Data</h3>
            <p className="text-sm text-text-secondary">Live exchange rates updated every minute</p>
          </div>
          <div className="text-center">
            <Key className="w-8 h-8 text-primary mx-auto mb-2" />
            <h3 className="font-semibold text-text-primary">Secure Access</h3>
            <p className="text-sm text-text-secondary">API key authentication with rate limiting</p>
          </div>
          <div className="text-center">
            <ExternalLink className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <h3 className="font-semibold text-text-primary">Easy Integration</h3>
            <p className="text-sm text-text-secondary">RESTful API with comprehensive SDKs</p>
          </div>
        </div>
      </div>

      {/* Authentication */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <h3 className="text-xl font-semibold text-text-primary mb-4">Authentication</h3>
        
        <Alert variant="info" className="mb-4">
          All API requests require authentication using your API key in the Authorization header.
        </Alert>

        <div className="bg-gray-900 rounded-lg p-4 relative">
          <code className="text-green-400 text-sm">
            Authorization: Bearer YOUR_API_KEY
          </code>
          <Button
            variant="outline"
            size="sm"
            className="absolute top-2 right-2 bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700"
            onClick={() => copyToClipboard('Authorization: Bearer YOUR_API_KEY', 'auth')}
          >
            <Copy className="w-4 h-4" />
          </Button>
        </div>

        <p className="text-sm text-text-secondary mt-4">
          Get your API key by signing up for a free account. Free tier includes 1,000 requests per month.
        </p>
      </div>

      {/* API Endpoints */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <h3 className="text-xl font-semibold text-text-primary mb-6">API Endpoints</h3>
        
        <div className="space-y-8">
          {endpoints.map((endpoint, index) => (
            <div key={index} className="border-b border-gray-200 last:border-b-0 pb-8 last:pb-0">
              <div className="flex items-center space-x-3 mb-4">
                <span className={`px-2 py-1 text-xs font-semibold rounded ${
                  endpoint.method === 'GET' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                }`}>
                  {endpoint.method}
                </span>
                <code className="text-sm font-mono text-text-primary">{endpoint.path}</code>
              </div>
              
              <p className="text-text-secondary mb-4">{endpoint.description}</p>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-text-primary mb-2">Example Request</h4>
                  <div className="bg-gray-900 rounded-lg p-4 relative">
                    <pre className="text-green-400 text-sm overflow-x-auto">
                      <code>{endpoint.example}</code>
                    </pre>
                    <Button
                      variant="outline"
                      size="sm"
                      className="absolute top-2 right-2 bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700"
                      onClick={() => copyToClipboard(endpoint.example, `example-${index}`)}
                    >
                      <Copy className="w-4 h-4" />
                      {copiedEndpoint === `example-${index}` && (
                        <span className="ml-1 text-xs">Copied!</span>
                      )}
                    </Button>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-semibold text-text-primary mb-2">Example Response</h4>
                  <div className="bg-gray-900 rounded-lg p-4 relative">
                    <pre className="text-blue-400 text-sm overflow-x-auto">
                      <code>{endpoint.response}</code>
                    </pre>
                    <Button
                      variant="outline"
                      size="sm"
                      className="absolute top-2 right-2 bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700"
                      onClick={() => copyToClipboard(endpoint.response, `response-${index}`)}
                    >
                      <Copy className="w-4 h-4" />
                      {copiedEndpoint === `response-${index}` && (
                        <span className="ml-1 text-xs">Copied!</span>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SDK Examples */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <h3 className="text-xl font-semibold text-text-primary mb-6">SDK Examples</h3>
        
        <div className="space-y-6">
          {Object.entries(sdkExamples).map(([language, code]) => (
            <div key={language}>
              <h4 className="text-lg font-semibold text-text-primary mb-3 capitalize">
                {language === 'node' ? 'Node.js' : language}
              </h4>
              <div className="bg-gray-900 rounded-lg p-4 relative">
                <pre className="text-yellow-400 text-sm overflow-x-auto">
                  <code>{code}</code>
                </pre>
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute top-2 right-2 bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700"
                  onClick={() => copyToClipboard(code, `sdk-${language}`)}
                >
                  <Copy className="w-4 h-4" />
                  {copiedEndpoint === `sdk-${language}` && (
                    <span className="ml-1 text-xs">Copied!</span>
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rate Limits */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <h3 className="text-xl font-semibold text-text-primary mb-4">Rate Limits & Pricing</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-gray-200 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-text-primary mb-2">Free</h4>
            <div className="text-3xl font-bold text-text-primary mb-4">$0<span className="text-lg font-normal">/month</span></div>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>• 1,000 requests/month</li>
              <li>• Basic rate data</li>
              <li>• Community support</li>
              <li>• Standard rate limits</li>
            </ul>
            <Button className="w-full mt-6" variant="outline">
              Get Started
            </Button>
          </div>
          
          <div className="border-2 border-primary rounded-lg p-6 relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span className="bg-primary text-white px-3 py-1 text-xs font-semibold rounded-full">
                Popular
              </span>
            </div>
            <h4 className="text-lg font-semibold text-text-primary mb-2">Pro</h4>
            <div className="text-3xl font-bold text-text-primary mb-4">$15<span className="text-lg font-normal">/month</span></div>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>• 100,000 requests/month</li>
              <li>• Historical data access</li>
              <li>• Bulk conversion tools</li>
              <li>• Priority support</li>
              <li>• Higher rate limits</li>
            </ul>
            <Button className="w-full mt-6">
              Start Free Trial
            </Button>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-text-primary mb-2">Enterprise</h4>
            <div className="text-3xl font-bold text-text-primary mb-4">Custom</div>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>• Unlimited requests</li>
              <li>• Custom integrations</li>
              <li>• Dedicated support</li>
              <li>• SLA guarantees</li>
              <li>• Webhook support</li>
            </ul>
            <Button className="w-full mt-6" variant="outline">
              Contact Sales
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiDocumentation;
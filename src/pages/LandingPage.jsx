import React from 'react'
import { Link } from 'react-router-dom'
import { 
  MapPin, 
  Clock, 
  BarChart3, 
  Truck,
  ArrowRight,
  Check
} from 'lucide-react'
import Button from '../components/ui/Button'

const LandingPage = () => {
  const features = [
    {
      icon: MapPin,
      title: 'Smart Route Optimization',
      description: 'AI-powered algorithms create the most efficient delivery routes, saving time and fuel costs.'
    },
    {
      icon: Clock,
      title: 'Real-time Tracking',
      description: 'Live updates and automatic re-routing based on traffic conditions and delivery windows.'
    },
    {
      icon: Truck,
      title: 'Job Management',
      description: 'Streamlined dispatch system for assigning and tracking delivery jobs across your fleet.'
    },
    {
      icon: BarChart3,
      title: 'Performance Analytics',
      description: 'Comprehensive insights into delivery performance, efficiency metrics, and business growth.'
    }
  ]

  const pricingTiers = [
    {
      name: 'Starter',
      price: '$29',
      description: 'Perfect for individual drivers',
      features: [
        'Basic route optimization',
        'Up to 50 deliveries/month',
        'Mobile app access',
        'Email support'
      ]
    },
    {
      name: 'Professional',
      price: '$79',
      description: 'For small delivery fleets',
      features: [
        'Advanced route optimization',
        'Up to 500 deliveries/month',
        'Real-time tracking',
        'Analytics dashboard',
        'Priority support'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: '$199',
      description: 'For large operations',
      features: [
        'Unlimited deliveries',
        'Custom integrations',
        'Advanced analytics',
        'Dedicated support',
        'API access'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="px-4 py-6 lg:px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="text-2xl font-bold gradient-text">RouteRover</div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-textSecondary hover:text-textPrimary transition-colors">Features</a>
            <a href="#pricing" className="text-textSecondary hover:text-textPrimary transition-colors">Pricing</a>
            <a href="#about" className="text-textSecondary hover:text-textPrimary transition-colors">About</a>
            <Link to="/auth">
              <Button variant="outline">Sign In</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-4 py-12 lg:px-6 lg:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-slide-up">
              <h1 className="text-4xl lg:text-6xl font-bold text-textPrimary leading-tight">
                Optimize your last-mile deliveries, 
                <span className="gradient-text"> mile by mile</span>
              </h1>
              <p className="text-lg lg:text-xl text-textSecondary leading-relaxed">
                Turn your biggest constraint into your fastest tool. Streamline route planning, track deliveries in real-time, and boost your operational efficiency with intelligent automation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/auth">
                  <Button variant="gradient" size="lg" className="w-full sm:w-auto">
                    Start Free Trial
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Watch Demo
                </Button>
              </div>
            </div>
            
            {/* Mobile Mockup */}
            <div className="relative flex justify-center lg:justify-end animate-fade-in">
              <div className="relative">
                {/* Phone Frame */}
                <div className="relative w-72 h-[600px] bg-black rounded-[3rem] p-2 shadow-2xl">
                  <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                    {/* Status Bar */}
                    <div className="h-6 bg-gray-50 flex items-center justify-between px-6 text-xs">
                      <span>9:41</span>
                      <div className="flex space-x-1">
                        <div className="w-4 h-2 bg-green-500 rounded-sm"></div>
                        <div className="w-4 h-2 bg-green-500 rounded-sm"></div>
                        <div className="w-6 h-2 bg-green-500 rounded-sm"></div>
                      </div>
                    </div>
                    
                    {/* App Content */}
                    <div className="gradient-bg h-32 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Truck className="h-8 w-8 mx-auto mb-2" />
                        <h3 className="font-semibold">RouteRover</h3>
                      </div>
                    </div>
                    
                    <div className="p-6 space-y-4">
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Today's Route</span>
                          <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded">Active</span>
                        </div>
                        <div className="text-xs text-gray-600">8 stops • 24.5 miles</div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs">1</div>
                          <div className="flex-1">
                            <div className="text-sm font-medium">123 Main Street</div>
                            <div className="text-xs text-gray-600">Pickup • 9:00 AM</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-white text-xs">2</div>
                          <div className="flex-1">
                            <div className="text-sm font-medium">456 Oak Avenue</div>
                            <div className="text-xs text-gray-600">Delivery • 10:30 AM</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-white text-xs">3</div>
                          <div className="flex-1">
                            <div className="text-sm font-medium">789 Pine Street</div>
                            <div className="text-xs text-gray-600">Delivery • 12:00 PM</div>
                          </div>
                        </div>
                      </div>
                      
                      <button className="w-full bg-blue-500 text-white py-3 rounded-lg text-sm font-medium">
                        Start Navigation
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3 animate-bounce">
                  <div className="text-xs text-gray-600">Route Optimized!</div>
                  <div className="text-sm font-bold text-green-600">-23% time saved</div>
                </div>
                
                <div className="absolute -bottom-4 -right-4 bg-white rounded-lg shadow-lg p-3">
                  <div className="text-xs text-gray-600">Live Tracking</div>
                  <div className="text-sm font-bold text-blue-600">3.2 miles away</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 py-20 bg-gray-50 lg:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-textPrimary mb-4">
              Everything you need to optimize deliveries
            </h2>
            <p className="text-lg text-textSecondary max-w-2xl mx-auto">
              From route planning to performance analytics, RouteRover provides all the tools you need to run efficient delivery operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-6">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-textPrimary mb-3">{feature.title}</h3>
                  <p className="text-textSecondary leading-relaxed">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="px-4 py-20 lg:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-textPrimary mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-lg text-textSecondary">
              Choose the plan that fits your delivery operation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <div key={index} className={`bg-white rounded-lg p-8 shadow-sm border-2 ${
                tier.popular ? 'border-primary' : 'border-gray-200'
              }`}>
                {tier.popular && (
                  <div className="bg-primary text-white text-sm font-medium px-3 py-1 rounded-full inline-block mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-semibold text-textPrimary mb-2">{tier.name}</h3>
                <div className="text-3xl font-bold text-textPrimary mb-2">
                  {tier.price}<span className="text-lg text-textSecondary">/month</span>
                </div>
                <p className="text-textSecondary mb-6">{tier.description}</p>
                
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="h-5 w-5 text-green-500 mr-3" />
                      <span className="text-textSecondary">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link to="/auth">
                  <Button 
                    variant={tier.popular ? "gradient" : "outline"} 
                    className="w-full"
                  >
                    Get Started
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 gradient-bg lg:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to optimize your deliveries?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of drivers and fleet managers who've streamlined their operations with RouteRover.
          </p>
          <Link to="/auth">
            <Button variant="secondary" size="lg">
              Start Your Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-12 bg-gray-900 text-white lg:px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-2xl font-bold gradient-text mb-4">RouteRover</div>
          <p className="text-gray-400 mb-8">Optimize your last-mile deliveries, mile by mile.</p>
          <div className="text-sm text-gray-500">
            © 2024 RouteRover. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
import Button from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const PcMaticSupport = () => {
  const [activeTab, setActiveTab] = useState('features');

  const features = [
    {
      icon: "🛡️",
      title: "Installation & Setup",
      description: "Expert help with installing and configuring PC Matic on any device",
      details: "We ensure PC Matic is properly installed and configured for maximum protection without slowing down your system."
    },
    {
      icon: "🔍",
      title: "Virus & Malware Removal",
      description: "Deep scan and removal of all types of malware, spyware, and viruses",
      details: "Our technicians perform thorough scans to detect and remove even the most stubborn infections, restoring your PC's health."
    },
    {
      icon: "⚡",
      title: "Performance Optimization",
      description: "Speed up your PC and fix slowdowns caused by PC Matic or other issues",
      details: "We optimize your PC Matic settings and overall system for the perfect balance of security and performance."
    },
    {
      icon: "🔄",
      title: "Subscription & Renewal Help",
      description: "Assistance with renewals, license activation, and plan upgrades",
      details: "Never worry about lapsed protection. We help you manage subscriptions and find the best plans for your needs."
    },
    {
      icon: "🌐",
      title: "Firewall Configuration",
      description: "Set up and optimize firewall settings for maximum security",
      details: "We ensure your firewall works seamlessly with PC Matic while maintaining strong protection against threats."
    },
    {
      icon: "💾",
      title: "Data Backup & Recovery",
      description: "Protect your important files and recover lost data",
      details: "Comprehensive backup solutions and data recovery services to keep your important files safe."
    },
    {
      icon: "📱",
      title: "Multi-Device Setup",
      description: "Install and sync PC Matic across all your devices",
      details: "We help you protect all your Windows, Mac, and Android devices with a single PC Matic subscription."
    },
    {
      icon: "🎯",
      title: "Custom Scan Configuration",
      description: "Set up scheduled scans and custom scan profiles",
      details: "We configure PC Matic to scan exactly what you want, when you want, without disrupting your work."
    },
    {
      icon: "🔧",
      title: "Troubleshooting & Fixes",
      description: "Resolve PC Matic errors, crashes, and compatibility issues",
      details: "From error codes to program crashes, we diagnose and fix all PC Matic-related issues quickly."
    }
  ];

  const commonIssues = [
    { issue: "PC Matic won't install or update", solutions: "135+", icon: "❌" },
    { issue: "Computer running slow after update", solutions: "89+", icon: "🐢" },
    { issue: "False positive detections", solutions: "76+", icon: "⚠️" },
    { issue: "License activation failed", solutions: "112+", icon: "🔑" },
    { issue: "Firewall blocking internet", solutions: "94+", icon: "🔥" },
    { issue: "Scheduled scans not working", solutions: "67+", icon: "⏰" },
    { issue: "PC Matic keeps crashing", solutions: "103+", icon: "💥" },
    { issue: "Unable to remove detected threats", solutions: "156+", icon: "🦠" },
    { issue: "High CPU/RAM usage", solutions: "88+", icon: "📊" },
    { issue: "Compatibility with other software", solutions: "72+", icon: "🔄" },
    { issue: "Email support not responding", solutions: "45+", icon: "📧" },
    { issue: "Subscription renewal failed", solutions: "93+", icon: "💰" }
  ];

  const plans = [
    {
      name: "Basic Support",
      price: "$29",
      period: "month",
      features: [
        "Email Support (24hr response)",
        "Basic Troubleshooting",
        "1 Device",
        "Knowledge Base Access",
        "Email Only Support"
      ],
      icon: "🟢",
      popular: false
    },
    {
      name: "Pro Support",
      price: "$49",
      period: "month",
      features: [
        "Priority Email Support",
        "Live Chat Support",
        "Phone Support (8am-8pm)",
        "3 Devices",
        "Virus Removal",
        "Performance Optimization",
        "48hr Response Time"
      ],
      icon: "🔵",
      popular: true
    },
    {
      name: "Business Support",
      price: "$99",
      period: "month",
      features: [
        "24/7 Phone Support",
        "Emergency Priority",
        "10 Devices",
        "Remote Assistance",
        "SLA Guarantee",
        "Dedicated Account Manager",
        "1hr Response Time"
      ],
      icon: "⚫",
      popular: false
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "month",
      features: [
        "Unlimited Devices",
        "24/7 Dedicated Support",
        "On-site Assistance",
        "Custom Integration",
        "Volume Licensing",
        "SLA with Penalties",
        "15min Response Time"
      ],
      icon: "💎",
      popular: false
    }
  ];

  const stats = [
    { number: "50,000+", label: "PCs Fixed", icon: "💻" },
    { number: "98%", label: "Success Rate", icon: "⭐" },
    { number: "15 min", label: "Avg Response", icon: "⚡" },
    { number: "24/7", label: "Availability", icon: "🕐" },
    { number: "150+", label: "Experts", icon: "👨‍💻" },
    { number: "10+", label: "Years Experience", icon: "📅" }
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Small Business Owner",
      content: "PC Matic was slowing down my entire office network. Their team optimized everything in 30 minutes. Now it's faster than ever!",
      rating: 5,
      image: "👨‍💼"
    },
    {
      name: "Priya Sharma",
      role: "IT Manager at Tech Corp",
      content: "We had a critical virus outbreak. Their emergency team responded in 5 minutes and cleaned all 50 computers remotely. Amazing service!",
      rating: 5,
      image: "👩‍💼"
    },
    {
      name: "Amit Patel",
      role: "Freelance Designer",
      content: "My PC Matic subscription wasn't activating. They fixed it in 10 minutes and even helped me save money by switching to annual plan.",
      rating: 5,
      image: "👨‍💻"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-purple-900 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block bg-blue-500 bg-opacity-20 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              🛡️ Official PC Matic Support Partner
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              PC Matic Antivirus
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300"> Expert Support</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Get professional help with installation, virus removal, performance optimization, and all PC Matic issues. Available 24/7.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                text="Get Support Now" 
                variant="secondary" 
                size="lg"
                link="https://getchatsupport.live/"
              />
              <Button 
                text="View Plans" 
                variant="outline-white" 
                size="lg"
                link="#plans"
              />
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center gap-8 mt-12 text-blue-200">
              <span className="flex items-center">🔒 256-bit Encryption</span>
              <span className="flex items-center">⭐ 4.9/5 Rating (2.5k+ reviews)</span>
              <span className="flex items-center">🏆 10k+ Happy Customers</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 shadow-md">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-blue-600">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Tabs */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Complete PC Matic <span className="text-blue-600">Support</span></h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to keep your PC Matic running perfectly
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-10">
          <div className="bg-white p-1 rounded-full shadow-md inline-flex">
            {['features', 'issues', 'plans'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-full font-semibold transition capitalize ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {tab === 'features' && '✨ Support Features'}
                {tab === 'issues' && '🔧 Common Issues'}
                {tab === 'plans' && '💰 Support Plans'}
              </button>
            ))}
          </div>
        </div>

        {/* Features Grid */}
        {activeTab === 'features' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition group">
                <div className="text-5xl mb-4 transform group-hover:scale-110 transition">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <p className="text-sm text-gray-500 border-t pt-4">{feature.details}</p>
                <a 
                  href="https://getchatsupport.live/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-blue-600 hover:text-blue-800 font-semibold"
                >
                  Get Help Now →
                </a>
              </div>
            ))}
          </div>
        )}

        {/* Common Issues Grid */}
        {activeTab === 'issues' && (
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {commonIssues.map((item, index) => (
                <a
                  key={index}
                  href="https://getchatsupport.live/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition group"
                >
                  <div className="flex items-start space-x-4">
                    <span className="text-3xl group-hover:scale-110 transition">{item.icon}</span>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-2">{item.issue}</h3>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-green-600">{item.solutions} solutions</span>
                        <span className="text-blue-600 group-hover:translate-x-1 transition">→</span>
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
            <div className="text-center mt-8">
              <p className="text-gray-600">Don't see your issue? We fix everything PC Matic related!</p>
            </div>
          </div>
        )}

        {/* Plans Grid */}
        {activeTab === 'plans' && (
          <div id="plans" className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <div key={index} className={`bg-white rounded-2xl shadow-lg overflow-hidden ${
                plan.popular ? 'ring-2 ring-blue-500 transform scale-105' : ''
              }`}>
                {plan.popular && (
                  <div className="bg-blue-500 text-white text-center py-2 text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="p-6">
                  <div className="text-3xl mb-3">{plan.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-3xl font-bold">{plan.price}</span>
                    <span className="text-gray-600">/{plan.period}</span>
                  </div>
                  <ul className="space-y-2 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start text-sm">
                        <span className="text-green-500 mr-2 mt-0.5">✓</span>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    text="Choose Plan" 
                    variant={plan.popular ? 'primary' : 'outline'}
                    link="https://getchatsupport.live/"
                    fullWidth={true}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* How It Works */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="flex flex-col md:flex-row justify-between max-w-4xl mx-auto relative">
            {[
              { step: "1", title: "Contact Us", desc: "Chat, call, or email us", icon: "📞" },
              { step: "2", title: "Describe Issue", desc: "Tell us your PC Matic problem", icon: "💬" },
              { step: "3", title: "Connect Remotely", desc: "We access your PC (with permission)", icon: "🖥️" },
              { step: "4", title: "Get Solution", desc: "Your issue fixed in minutes", icon: "✅" }
            ].map((item, index) => (
              <div key={index} className="text-center flex-1 relative">
                <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4">
                  {item.icon}
                </div>
                <div className="absolute top-0 left-1/2 w-full h-0.5 bg-blue-200 hidden md:block"></div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-4">{testimonial.image}</div>
                <div>
                  <div className="font-bold text-lg">{testimonial.name}</div>
                  <div className="text-gray-600 text-sm">{testimonial.role}</div>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 italic">"{testimonial.content}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* Emergency Support */}
      <section className="bg-red-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="text-6xl mb-4 inline-block">🚨</span>
            <h2 className="text-4xl font-bold text-red-800 mb-4">Critical PC Issue?</h2>
            <p className="text-xl text-red-700 mb-8">
              Virus infection? PC won't boot? Data at risk? Get immediate emergency assistance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                text="Emergency Support" 
                variant="primary"
                size="lg"
                link="https://getchatsupport.live/"
              />
              <Button 
                text="Call Now: +1 (800) 123-4567" 
                variant="outline"
                size="lg"
                link="https://getchatsupport.live/"
              />
            </div>
            <p className="text-sm text-red-600 mt-4">Average response: Under 2 minutes for emergency calls</p>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Common PC Matic Questions</h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {[
            {
              q: "How do I renew my PC Matic subscription?",
              a: "We can help you renew your subscription, find discount codes, and ensure continuous protection. Contact us for assistance."
            },
            {
              q: "Can you remove viruses remotely?",
              a: "Yes, our technicians can remotely access your computer (with permission) to remove viruses, malware, and spyware safely."
            },
            {
              q: "Why is my PC slow after installing PC Matic?",
              a: "This is common and fixable. We optimize PC Matic settings to balance protection and performance perfectly."
            },
            {
              q: "How do I transfer PC Matic to a new computer?",
              a: "We handle the entire transfer process, including deactivating the old license and installing on your new device."
            }
          ].map((faq, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow">
              <h3 className="font-semibold text-lg mb-2">{faq.q}</h3>
              <p className="text-gray-600 mb-3">{faq.a}</p>
              <a 
                href="https://getchatsupport.live/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline text-sm font-semibold"
              >
                Get Help Now →
              </a>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/faq" className="text-blue-600 hover:underline font-semibold">
            View all PC Matic FAQs →
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Fix Your PC Matic Issues?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us for their PC Matic support needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              text="Get Support Now" 
              variant="secondary" 
              size="lg"
              link="https://getchatsupport.live/"
            />
            <Button 
              text="View Support Plans" 
              variant="outline-white" 
              size="lg"
              link="#plans"
            />
          </div>
          <p className="text-white/80 mt-6">30-day money-back guarantee • No hidden fees • 24/7 support</p>
        </div>
      </section>
    </div>
  );
};

export default PcMaticSupport;
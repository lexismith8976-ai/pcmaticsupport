import Button from '../components/ui/Button';
import { Link } from 'react-router-dom';

const PcMaticSupport = () => {
  const features = [
    {
      icon: "🛡️",
      title: "Installation & Setup",
      description: "Get help with installing and configuring PC Matic on your device",
      price: "Free with any plan"
    },
    {
      icon: "🔍",
      title: "Virus & Malware Removal",
      description: "Deep scan and removal of viruses, spyware, and malware",
      price: "Included in Pro Plan"
    },
    {
      icon: "⚡",
      title: "Performance Optimization",
      description: "Speed up your PC and fix performance issues",
      price: "Included in all plans"
    },
    {
      icon: "🔄",
      title: "Subscription & Billing",
      description: "Help with renewals, upgrades, and billing issues",
      price: "24/7 Support"
    },
    {
      icon: "🌐",
      title: "Firewall Configuration",
      description: "Set up and configure firewall settings",
      price: "Premium Support"
    },
    {
      icon: "💾",
      title: "Data Backup & Recovery",
      description: "Protect and recover your important data",
      price: "Business Plan"
    }
  ];

  const commonIssues = [
    "PC Matic won't install",
    "Computer running slow after update",
    "False positive detection",
    "Unable to renew subscription",
    "Firewall blocking internet",
    "Scheduled scans not working",
    "License activation failed",
    "PC Matic keeps crashing"
  ];

  const plans = [
    {
      name: "Basic",
      price: "$29/mo",
      features: ["Email Support", "Basic Troubleshooting", "1 Device"],
      popular: false
    },
    {
      name: "Pro",
      price: "$49/mo",
      features: ["Priority Support", "Phone Support", "3 Devices", "Virus Removal"],
      popular: true
    },
    {
      name: "Business",
      price: "$99/mo",
      features: ["24/7 Phone Support", "10 Devices", "Remote Assistance", "SLA Guarantee"],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">PC Matic Antivirus Support</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto mb-8">
            Expert help for installation, virus removal, and all PC Matic issues. Available 24/7.
          </p>
          <Button 
            text="Get Support Now" 
            variant="secondary"
            link="https://getchatsupport.live/"
          />
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-4">What We Can Help With</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Comprehensive support for all PC Matic products and features
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-600 mb-3">{feature.description}</p>
              <p className="text-sm text-blue-600 font-semibold mb-4">{feature.price}</p>
              <a 
                href="https://getchatsupport.live/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center"
              >
                Get Help Now →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Common Issues */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Common PC Matic Issues</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {commonIssues.map((issue, index) => (
              <a 
                key={index}
                href="https://getchatsupport.live/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition text-center"
              >
                <span className="text-gray-800">{issue}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Support Plans */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-4">Support Plans</h2>
        <p className="text-center text-gray-600 mb-12">Choose the plan that fits your needs</p>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div key={index} className={`bg-white rounded-2xl shadow-lg overflow-hidden ${
              plan.popular ? 'ring-2 ring-blue-500 transform scale-105' : ''
            }`}>
              {plan.popular && (
                <div className="bg-blue-500 text-white text-center py-2 text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="text-3xl font-bold mb-6">{plan.price}</div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-gray-700">
                      <span className="text-green-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  text="Choose Plan" 
                  variant={plan.popular ? 'primary' : 'secondary'}
                  link="https://getchatsupport.live/"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Emergency Support */}
      <section className="bg-red-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-red-800 mb-4">Critical Issue?</h2>
          <p className="text-lg text-red-700 mb-8 max-w-2xl mx-auto">
            If your computer is infected or not working properly, get immediate help from our experts.
          </p>
          <Button 
            text="Emergency Support" 
            variant="primary"
            link="https://getchatsupport.live/"
          />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Quick Answers</h2>
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="bg-white rounded-lg p-6 shadow">
            <h3 className="font-semibold text-lg mb-2">How do I renew my PC Matic subscription?</h3>
            <p className="text-gray-600">We can help you renew your subscription or change your plan. Contact our support team for assistance.</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow">
            <h3 className="font-semibold text-lg mb-2">Can you remove viruses remotely?</h3>
            <p className="text-gray-600">Yes, our technicians can remotely access your computer (with permission) to remove viruses and malware.</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow">
            <h3 className="font-semibold text-lg mb-2">Is PC Matic better than other antivirus?</h3>
            <p className="text-gray-600">PC Matic uses whitelisting technology which can be more effective. We can help you understand the benefits.</p>
          </div>
        </div>
        <div className="text-center mt-8">
          <Link to="/faq" className="text-blue-600 hover:underline">View all FAQs →</Link>
        </div>
      </section>
    </div>
  );
};

export default PcMaticSupport;
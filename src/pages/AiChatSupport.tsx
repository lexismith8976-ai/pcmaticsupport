import Button from '../components/ui/Button';

const AiChatSupport = () => {
  const features = [
    {
      icon: "🤖",
      title: "24/7 AI Assistance",
      description: "Instant responses to your queries anytime, anywhere",
      benefit: "No waiting time"
    },
    {
      icon: "🎯",
      title: "Smart Problem Solving",
      description: "AI-powered diagnostics for accurate solutions",
      benefit: "95% resolution rate"
    },
    {
      icon: "🔄",
      title: "Multi-language Support",
      description: "Chat in your preferred language",
      benefit: "20+ languages"
    },
    {
      icon: "📊",
      title: "Context Awareness",
      description: "AI remembers your conversation history",
      benefit: "Personalized help"
    },
    {
      icon: "🚀",
      title: "Instant Escalation",
      description: "Seamless handoff to human experts when needed",
      benefit: "Best of both worlds"
    },
    {
      icon: "🔒",
      title: "Secure & Private",
      description: "End-to-end encrypted conversations",
      benefit: "Bank-level security"
    }
  ];

  const useCases = [
    {
      industry: "E-commerce",
      examples: ["Order tracking", "Returns & refunds", "Product recommendations"]
    },
    {
      industry: "SaaS",
      examples: ["Technical support", "Billing questions", "Feature guidance"]
    },
    {
      industry: "Healthcare",
      examples: ["Appointment scheduling", "Insurance queries", "General info"]
    },
    {
      industry: "Education",
      examples: ["Student support", "Course information", "Technical issues"]
    }
  ];

  const plans = [
    {
      name: "Starter",
      price: "$49",
      period: "month",
      features: [
        "500 conversations/month",
        "Basic AI training",
        "Email support",
        "Basic analytics"
      ]
    },
    {
      name: "Professional",
      price: "$99",
      period: "month",
      popular: true,
      features: [
        "2000 conversations/month",
        "Advanced AI training",
        "Priority support",
        "Advanced analytics",
        "Custom integration",
        "Human handoff"
      ]
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "month",
      features: [
        "Unlimited conversations",
        "Dedicated AI instance",
        "24/7 phone support",
        "SLA guarantee",
        "API access",
        "Custom development"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-teal-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">AI Chat Support</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto mb-8">
            Intelligent, instant, and always available. Get AI-powered support for your customers.
          </p>
          <Button 
            text="Try AI Chat Now" 
            variant="secondary"
            link="https://getchatsupport.live/"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 -mt-10">
        <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {[
            { number: "99.9%", label: "Uptime" },
            { number: "<2s", label: "Response Time" },
            { number: "20+", label: "Languages" },
            { number: "95%", label: "Resolution Rate" }
          ].map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-3xl font-bold text-green-600">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-4">Why Choose Our AI Chat Support?</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Powered by advanced AI to provide instant, accurate support
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-600 mb-2">{feature.description}</p>
              <p className="text-sm text-green-600 font-semibold">{feature.benefit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="flex flex-col md:flex-row justify-center items-center space-y-8 md:space-y-0 md:space-x-8 max-w-4xl mx-auto">
            {[
              { step: "1", title: "Connect", desc: "Integrate our AI chat in minutes" },
              { step: "2", title: "Train", desc: "Customize with your knowledge base" },
              { step: "3", title: "Launch", desc: "Start supporting customers 24/7" },
              { step: "4", title: "Improve", desc: "AI learns and gets smarter" }
            ].map((item, index) => (
              <div key={index} className="text-center relative">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm max-w-[200px]">{item.desc}</p>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-8 h-0.5 bg-gray-300"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Perfect For Every Industry</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {useCases.map((item, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-green-600">{item.industry}</h3>
              <ul className="space-y-2">
                {item.examples.map((example, i) => (
                  <li key={i} className="text-gray-700 flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    {example}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Simple Pricing</h2>
          <p className="text-center text-gray-400 mb-12">No hidden fees. Cancel anytime.</p>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <div key={index} className={`bg-gray-800 rounded-2xl overflow-hidden ${
                plan.popular ? 'ring-2 ring-green-500 transform scale-105' : ''
              }`}>
                {plan.popular && (
                  <div className="bg-green-500 text-white text-center py-2 text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-gray-400">/{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-gray-300">
                        <span className="text-green-500 mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    text="Get Started" 
                    variant={plan.popular ? 'primary' : 'secondary'}
                    link="https://getchatsupport.live/"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl p-8 md:p-12 text-white text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Try AI Chat Support Now</h2>
          <p className="text-xl opacity-90 mb-8">
            Experience the future of customer support. Get instant answers to your questions.
          </p>
          <Button 
            text="Start Free Trial" 
            variant="secondary"
            link="https://getchatsupport.live/"
          />
        </div>
      </section>
    </div>
  );
};

export default AiChatSupport;
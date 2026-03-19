import PricingCard from '../components/ui/PricingCard';
import Button from '../components/ui/Button';

const Plans = () => {
  const plans = [
    {
      title: "Basic",
      price: "29",
      period: "month",
      features: [
        "PC Matic Basic Support",
        "Email Support (24hr response)",
        "Basic AI Chat Assistance",
        "1 Device",
        "Knowledge Base Access"
      ]
    },
    {
      title: "Pro",
      price: "49",
      period: "month",
      popular: true,
      features: [
        "PC Matic Premium Support",
        "Priority Email Support",
        "AI Chat Support (24/7)",
        "3 Devices",
        "Phone Support (8am-8pm)",
        "Monthly Security Report"
      ]
    },
    {
      title: "Business",
      price: "99",
      period: "month",
      features: [
        "All Pro Features",
        "24/7 Phone Support",
        "Custom AI Chatbot",
        "10 Devices",
        "Dedicated Account Manager",
        "API Access",
        "SLA Guarantee"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      {/* Header */}
      <div className="text-center mb-16 px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Choose the plan that fits your needs. All plans include 24/7 support access.
        </p>
      </div>

      {/* Pricing Grid */}
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <PricingCard key={index} {...plan} />
          ))}
        </div>
      </div>

      {/* Custom Plan */}
      <div className="container mx-auto px-4 mt-16">
        <div className="bg-blue-600 text-white rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Need a Custom Plan?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Contact us for enterprise solutions, custom AI chatbots, or volume discounts.
          </p>
          <Button 
            text="Contact Sales" 
            variant="secondary"
            link="https://getchatsupport.live/"
          />
        </div>
      </div>

      {/* Money Back Guarantee */}
      <div className="container mx-auto px-4 mt-16 text-center">
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <p className="text-green-800">
            🛡️ 30-day money-back guarantee on all plans. No questions asked.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Plans;
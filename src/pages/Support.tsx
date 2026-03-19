import Button from '../components/ui/Button';
import { Link } from 'react-router-dom';

const Support = () => {
  const supportOptions = [
    {
      title: "Live Chat",
      description: "Instant messaging with our support team",
      icon: "💬",
      availability: "24/7 Available",
      link: "https://getchatsupport.live/"
    },
    {
      title: "Phone Support",
      description: "Speak directly with a technician",
      icon: "📞",
      availability: "24/7 (Premium Plans)",
      link: "https://getchatsupport.live/"
    },
    {
      title: "Email Support",
      description: "Get detailed assistance via email",
      icon: "📧",
      availability: "Response within 2 hours",
      link: "https://getchatsupport.live/"
    },
    {
      title: "Remote Assistance",
      description: "Let us fix it remotely",
      icon: "🖥️",
      availability: "By appointment",
      link: "https://getchatsupport.live/"
    }
  ];

  const quickHelp = [
    { problem: "Installation Issues", icon: "⚙️", link: "/pc-matic-support" },
    { problem: "Virus Removal", icon: "🦠", link: "/pc-matic-support" },
    { problem: "Slow Computer", icon: "🐢", link: "/pc-matic-support" },
    { problem: "AI Chat Setup", icon: "🤖", link: "/ai-chat-support" },
    { problem: "Chatbot Integration", icon: "🔌", link: "/ai-chatbot" },
    { problem: "Billing Questions", icon: "💰", link: "/plans" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      {/* Hero */}
      <div className="text-center mb-16 px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">How Can We Help You Today?</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Choose your preferred support method. We're here 24/7.
        </p>
      </div>

      {/* Support Options Grid */}
      <div className="container mx-auto px-4 mb-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {supportOptions.map((option, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition">
              <div className="text-5xl mb-4">{option.icon}</div>
              <h3 className="text-xl font-bold mb-2">{option.title}</h3>
              <p className="text-gray-600 mb-2">{option.description}</p>
              <p className="text-sm text-green-600 mb-4">{option.availability}</p>
              <Button text="Start Now" variant="primary" link={option.link} />
            </div>
          ))}
        </div>
      </div>

      {/* Quick Help Topics */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Quick Help Topics</h2>
          <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {quickHelp.map((item, index) => (
              <Link
                key={index}
                to={item.link}
                className="bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition flex items-center space-x-3"
              >
                <span className="text-2xl">{item.icon}</span>
                <span className="font-medium">{item.problem}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Urgent Support */}
      <div className="container mx-auto px-4 py-16">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-red-800 mb-4">Urgent Issue?</h2>
          <p className="text-lg text-red-700 mb-6">
            If you're experiencing a critical issue, use our emergency support line.
          </p>
          <Button 
            text="Emergency Support" 
            variant="primary"
            link="https://getchatsupport.live/"
          />
        </div>
      </div>
    </div>
  );
};

export default Support;
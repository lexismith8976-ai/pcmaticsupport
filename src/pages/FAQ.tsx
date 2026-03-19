import { useState } from 'react';
import FAQItem from '../components/ui/FAQItem';
import Button from '../components/ui/Button';

const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const faqs = [
    // General Questions (4)
    {
      id: 1,
      category: 'General',
      question: "How quickly can I get support?",
      answer: "Our support team is available 24/7. For immediate assistance, use our live chat or call our support line. Average response time is under 2 minutes for chat and under 30 minutes for email. Emergency issues are prioritized immediately."
    },
    {
      id: 2,
      category: 'General',
      question: "What are your support hours?",
      answer: "We provide 24/7/365 support. Our team is always available, including weekends and holidays. You can reach us anytime through live chat, phone, or email."
    },
    {
      id: 3,
      category: 'General',
      question: "Do you offer support in multiple languages?",
      answer: "Yes! We offer support in English, Spanish, French, German, and Hindi. Our AI chat support also supports 20+ languages for automated responses."
    },
    {
      id: 4,
      category: 'General',
      question: "Is remote support safe and secure?",
      answer: "Absolutely. We use bank-level 256-bit encryption for all remote sessions. We never access your personal files without permission, and all sessions are logged for security. You can disconnect anytime."
    },

    // PC Matic Questions (6)
    {
      id: 5,
      category: 'PC Matic',
      question: "Do you support all versions of PC Matic?",
      answer: "Yes, we support all versions of PC Matic including Home, Pro, and Business editions. Our technicians are trained on the latest updates and features including PC Matic 5.0 and above."
    },
    {
      id: 6,
      category: 'PC Matic',
      question: "Can you help with PC Matic installation?",
      answer: "Yes, our experts can guide you through the installation process step-by-step. If needed, we can also do remote installation to ensure everything is configured correctly."
    },
    {
      id: 7,
      category: 'PC Matic',
      question: "How do I remove a virus detected by PC Matic?",
      answer: "Our technicians can help you safely remove any virus or malware detected by PC Matic. We'll guide you through the quarantine and removal process, or do it remotely for you."
    },
    {
      id: 8,
      category: 'PC Matic',
      question: "My PC Matic subscription expired. Can you help renew it?",
      answer: "Absolutely! We can help you renew your subscription, find the best available deals, and ensure your protection is restored immediately without any lapse in security."
    },
    {
      id: 9,
      category: 'PC Matic',
      question: "PC Matic is slowing down my computer. What should I do?",
      answer: "This is a common issue. Our experts can optimize your PC Matic settings to reduce resource usage while maintaining protection. We can also schedule scans during off-hours."
    },
    {
      id: 10,
      category: 'PC Matic',
      question: "Can PC Matic protect multiple devices?",
      answer: "Yes, PC Matic offers multi-device licenses. We can help you set up protection across all your Windows, Mac, and Android devices with a single subscription."
    },

    // AI Chat Support Questions (4)
    {
      id: 11,
      category: 'AI Chat Support',
      question: "What AI chat solutions do you offer?",
      answer: "We offer both AI-powered chat support for your customers and custom AI chatbot development for your business needs. Our solutions can be integrated with your existing systems including websites, mobile apps, and messaging platforms."
    },
    {
      id: 12,
      category: 'AI Chat Support',
      question: "How accurate is your AI chat support?",
      answer: "Our AI chat support has a 95% first-contact resolution rate. It continuously learns from interactions to improve accuracy. For complex issues, it seamlessly hands off to human experts."
    },
    {
      id: 13,
      category: 'AI Chat Support',
      question: "Can I integrate AI chat with my website?",
      answer: "Yes, we provide easy integration options including JavaScript widget, API access, and plugins for popular platforms like WordPress, Shopify, and Wix. Integration typically takes less than 30 minutes."
    },
    {
      id: 14,
      category: 'AI Chat Support',
      question: "Does AI chat support multiple languages?",
      answer: "Yes! Our AI chat supports 20+ languages including English, Spanish, French, German, Chinese, Japanese, and Hindi. It automatically detects the user's language and responds accordingly."
    },

    // AI Chatbot Questions (4)
    {
      id: 15,
      category: 'AI Chatbot',
      question: "What's the difference between AI Chat Support and AI Chatbot?",
      answer: "AI Chat Support is our service where we provide AI-powered support to your customers. AI Chatbot is a custom-built bot we develop specifically for your business, trained on your data and integrated with your systems."
    },
    {
      id: 16,
      category: 'AI Chatbot',
      question: "How long does it take to build a custom chatbot?",
      answer: "Standard chatbots take 2-3 weeks from consultation to deployment. Complex enterprise chatbots with custom integrations may take 4-6 weeks. We follow an agile process so you see progress throughout."
    },
    {
      id: 17,
      category: 'AI Chatbot',
      question: "Can the chatbot handle complex customer queries?",
      answer: "Yes, our AI chatbots are trained on your specific data and can handle complex, industry-specific queries. They can access your knowledge base, FAQ, and even integrate with your CRM for personalized responses."
    },
    {
      id: 18,
      category: 'AI Chatbot',
      question: "What platforms can the chatbot be deployed on?",
      answer: "Our chatbots can be deployed on websites, mobile apps (iOS/Android), WhatsApp, Facebook Messenger, Telegram, Slack, and custom applications. We provide SDK and API for maximum flexibility."
    },

    // Billing Questions (4)
    {
      id: 19,
      category: 'Billing',
      question: "Is there a setup fee?",
      answer: "No setup fees for any of our standard plans. You only pay the monthly subscription fee. For custom enterprise solutions, we'll provide a detailed quote with transparent pricing and no hidden costs."
    },
    {
      id: 20,
      category: 'Billing',
      question: "Can I cancel anytime?",
      answer: "Yes, you can cancel your subscription at any time. No long-term contracts required. If you cancel within the first 30 days, you'll receive a full refund. After that, you won't be charged for future months."
    },
    {
      id: 21,
      category: 'Billing',
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for annual plans. For enterprise customers, we also accept purchase orders and offer invoicing terms."
    },
    {
      id: 22,
      category: 'Billing',
      question: "Do you offer discounts for annual subscriptions?",
      answer: "Yes! Annual subscriptions come with 2 months free (effectively 16% discount). We also offer volume discounts for multiple seats and special pricing for non-profits and educational institutions."
    },

    // Technical Questions (4)
    {
      id: 23,
      category: 'Technical',
      question: "Do you offer phone support?",
      answer: "Yes, phone support is available 24/7 for Pro and Business plan customers. Basic plan customers have access to email and chat support. Emergency phone support is available for all customers during critical issues."
    },
    {
      id: 24,
      category: 'Technical',
      question: "What are your system requirements for remote support?",
      answer: "You only need an internet connection and a modern web browser. Our remote support tool works on Windows, Mac, and Linux. No software installation is required for basic support."
    },
    {
      id: 25,
      category: 'Technical',
      question: "How do I share my screen with support?",
      answer: "Our support team will provide a secure link. Clicking it starts a temporary remote session with your permission. You remain in control and can end the session anytime. No permanent software is installed."
    },
    {
      id: 26,
      category: 'Technical',
      question: "What happens if my issue isn't resolved in the first session?",
      answer: "We'll continue working until your issue is fully resolved. If needed, we'll escalate to senior technicians or schedule a follow-up session. Your satisfaction is guaranteed, or your money back."
    }
  ];

  const categories = [
    { id: 'all', name: 'All Questions', count: faqs.length },
    { id: 'General', name: 'General', count: faqs.filter(f => f.category === 'General').length },
    { id: 'PC Matic', name: 'PC Matic', count: faqs.filter(f => f.category === 'PC Matic').length },
    { id: 'AI Chat Support', name: 'AI Chat Support', count: faqs.filter(f => f.category === 'AI Chat Support').length },
    { id: 'AI Chatbot', name: 'AI Chatbot', count: faqs.filter(f => f.category === 'AI Chatbot').length },
    { id: 'Billing', name: 'Billing', count: faqs.filter(f => f.category === 'Billing').length },
    { id: 'Technical', name: 'Technical', count: faqs.filter(f => f.category === 'Technical').length }
  ];

  const filteredFaqs = activeCategory === 'all' 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-16">
      {/* Header */}
      <div className="text-center mb-12 px-4">
        <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
          📚 Knowledge Base
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Frequently Asked <span className="text-blue-600">Questions</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Everything you need to know about our services. Can't find what you're looking for? Just ask!
        </p>
      </div>

      {/* Search Bar */}
      <div className="container mx-auto px-4 mb-8">
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl">
              🔍
            </span>
            <input
              type="text"
              placeholder="Search for answers..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-xl shadow-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto">
          {/* Categories Sidebar */}
          <div className="lg:w-72 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <h3 className="font-bold text-lg mb-4 flex items-center">
                <span className="text-blue-600 mr-2">📋</span>
                Categories
              </h3>
              <ul className="space-y-2">
                {categories.map((category) => (
                  <li key={category.id}>
                    <button
                      onClick={() => setActiveCategory(category.id)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition ${
                        activeCategory === category.id
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <span>{category.name}</span>
                      <span className={`text-sm px-2 py-1 rounded-full ${
                        activeCategory === category.id
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}>
                        {category.count}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>

              {/* Quick Stats */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="font-semibold mb-3 text-sm text-gray-500">QUICK STATS</h4>
                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <span className="w-32 text-gray-600">Avg Response:</span>
                    <span className="font-semibold text-green-600">2 minutes</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="w-32 text-gray-600">Satisfaction:</span>
                    <span className="font-semibold text-green-600">98%</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="w-32 text-gray-600">Available:</span>
                    <span className="font-semibold text-green-600">24/7/365</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ List */}
          <div className="flex-1">
            {/* Category Header */}
            {activeCategory !== 'all' && (
              <div className="bg-white rounded-lg shadow p-6 mb-6">
                <h2 className="text-2xl font-bold text-gray-800">{activeCategory}</h2>
                <p className="text-gray-600">
                  {filteredFaqs.length} {filteredFaqs.length === 1 ? 'question' : 'questions'} in this category
                </p>
              </div>
            )}

            {/* FAQ Items */}
            <div className="space-y-4">
              {filteredFaqs.map((faq) => (
                <FAQItem key={faq.id} question={faq.question} answer={faq.answer} />
              ))}
            </div>

            {/* Still Have Questions */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-center mt-8">
              <h3 className="text-2xl font-bold text-white mb-4">Still Have Questions?</h3>
              <p className="text-blue-100 mb-6 max-w-md mx-auto">
                Can't find the answer you're looking for? Our support team is here to help 24/7.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  text="Live Chat" 
                  variant="secondary"
                  link="https://getchatsupport.live/"
                />
                <Button 
                  text="Email Support" 
                  variant="outline-white"
                  link="https://getchatsupport.live/"
                />
              </div>
            </div>

            {/* Popular Topics */}
            <div className="mt-12">
              <h3 className="text-xl font-bold mb-6">Popular Topics</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {['Installation Help', 'Virus Removal', 'Subscription Renewal', 
                  'AI Chat Setup', 'Billing Issues', 'Account Management'].map((topic, index) => (
                  <a
                    key={index}
                    href="https://getchatsupport.live/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white p-4 rounded-lg shadow hover:shadow-md transition text-center group"
                  >
                    <span className="text-2xl block mb-2">🔍</span>
                    <span className="text-gray-700 group-hover:text-blue-600 transition">{topic}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
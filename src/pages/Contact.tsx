import { useState } from 'react';
import Button from '../components/ui/Button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    priority: 'normal'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send to your backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const contactMethods = [
    {
      icon: "📞",
      title: "Phone Support",
      details: "+1 (800) 123-4567",
      availability: "24/7 Available",
      action: "Call Now",
      link: "https://getchatsupport.live/"
    },
    {
      icon: "💬",
      title: "Live Chat",
      details: "Instant messaging",
      availability: "Average response: 2 min",
      action: "Start Chat",
      link: "https://getchatsupport.live/"
    },
    {
      icon: "📧",
      title: "Email",
      details: "support@pcmaticsupport.com",
      availability: "Response within 2 hours",
      action: "Send Email",
      link: "https://getchatsupport.live/"
    },
    {
      icon: "📍",
      title: "Office",
      details: "123 Tech Street, Silicon Valley, CA",
      availability: "Mon-Fri: 9AM-6PM",
      action: "Get Directions",
      link: "https://getchatsupport.live/"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Have questions? Our support team is ready to help 24/7.
          </p>
        </div>
      </section>

      {/* Contact Methods Grid */}
      <section className="container mx-auto px-4 -mt-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {contactMethods.map((method, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition">
              <div className="text-4xl mb-3">{method.icon}</div>
              <h3 className="font-bold text-lg mb-1">{method.title}</h3>
              <p className="text-gray-600 text-sm mb-2">{method.details}</p>
              <p className="text-xs text-green-600 mb-4">{method.availability}</p>
              <a 
                href={method.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 font-semibold text-sm"
              >
                {method.action} →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid md:grid-cols-2">
              {/* Form Side */}
              <div className="p-8 md:p-10">
                <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                
                {isSubmitted && (
                  <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
                    ✓ Message sent successfully! We'll respond within 2 hours.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    >
                      <option value="">Select a subject</option>
                      <option value="pc-matic">PC Matic Support</option>
                      <option value="ai-chat">AI Chat Support</option>
                      <option value="chatbot">AI Chatbot</option>
                      <option value="billing">Billing Question</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Priority
                    </label>
                    <div className="flex space-x-4">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="priority"
                          value="low"
                          checked={formData.priority === 'low'}
                          onChange={handleChange}
                          className="mr-2"
                        />
                        Low
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="priority"
                          value="normal"
                          checked={formData.priority === 'normal'}
                          onChange={handleChange}
                          className="mr-2"
                        />
                        Normal
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="priority"
                          value="high"
                          checked={formData.priority === 'high'}
                          onChange={handleChange}
                          className="mr-2"
                        />
                        High
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      placeholder="Describe your issue in detail..."
                    />
                  </div>

                  <Button 
                    text="Send Message" 
                    variant="primary"
                    link="#" 
                  />
                </form>
              </div>

              {/* Info Side */}
              <div className="bg-blue-600 text-white p-8 md:p-10">
                <h2 className="text-2xl font-bold mb-6">Why Choose Us?</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <span className="text-2xl">⏰</span>
                    <div>
                      <h3 className="font-semibold mb-1">24/7 Availability</h3>
                      <p className="text-blue-100 text-sm">We're always here when you need us</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <span className="text-2xl">👨‍💻</span>
                    <div>
                      <h3 className="font-semibold mb-1">Expert Technicians</h3>
                      <p className="text-blue-100 text-sm">Certified professionals with years of experience</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <span className="text-2xl">🔒</span>
                    <div>
                      <h3 className="font-semibold mb-1">Secure & Private</h3>
                      <p className="text-blue-100 text-sm">Your data is always protected</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <span className="text-2xl">💰</span>
                    <div>
                      <h3 className="font-semibold mb-1">Money-Back Guarantee</h3>
                      <p className="text-blue-100 text-sm">30-day satisfaction guarantee</p>
                    </div>
                  </div>

                  <div className="border-t border-blue-400 my-6"></div>

                  <div>
                    <h3 className="font-semibold mb-2">Business Hours</h3>
                    <p className="text-blue-100 text-sm">Monday - Friday: 24/7</p>
                    <p className="text-blue-100 text-sm">Saturday - Sunday: 24/7</p>
                    <p className="text-blue-100 text-sm mt-2">Emergency support always available</p>
                  </div>

                  <a 
                    href="https://getchatsupport.live/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition mt-4"
                  >
                    Emergency Support →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Visit Our Office</h2>
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="h-96 bg-gray-200 flex items-center justify-center">
              {/* Replace with actual Google Maps iframe */}
              <div className="text-center">
                <p className="text-6xl mb-4">📍</p>
                <p className="text-gray-600">123 Tech Street, Silicon Valley, CA 94000</p>
                <a 
                  href="https://getchatsupport.live/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline mt-2 inline-block"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
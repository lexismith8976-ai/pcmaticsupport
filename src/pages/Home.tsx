import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { useState } from 'react';

const Home = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const services = [
    {
      icon: "🛡️",
      title: "PC Matic Care+",
      description: "Premium support for installation, virus removal, and performance optimization",
      features: ["24/7 Priority Support", "Remote Assistance", "Virus Removal", "Performance Tuning"],
      link: "/pc-matic-support",
      gradient: "from-blue-600 to-purple-600",
      stats: "50,000+ PCs Fixed"
    },
    {
      icon: "💬",
      title: "AI Chat Support",
      description: "Instant AI-powered assistance for all your technical issues",
      features: ["Instant Response", "20+ Languages", "Smart Diagnostics", "Human Handoff"],
      link: "/ai-chat-support",
      gradient: "from-green-600 to-teal-600",
      stats: "98% Resolution Rate"
    },
    {
      icon: "🤖",
      title: "Custom AI Chatbot",
      description: "Build intelligent chatbots tailored to your business needs",
      features: ["Custom Training", "Multi-platform", "Analytics", "Continuous Learning"],
      link: "/ai-chatbot",
      gradient: "from-purple-600 to-pink-600",
      stats: "10k+ Chatbots Built"
    }
  ];

  const stats = [
    { number: "50,000+", label: "PCs Fixed", icon: "💻", color: "text-blue-600" },
    { number: "24/7", label: "Support Available", icon: "⏰", color: "text-green-600" },
    { number: "98%", label: "Satisfaction Rate", icon: "⭐", color: "text-yellow-600" },
    { number: "15 min", label: "Avg Response", icon: "⚡", color: "text-purple-600" },
    { number: "150+", label: "Tech Experts", icon: "👨‍💻", color: "text-red-600" },
    { number: "10+", label: "Years Experience", icon: "📅", color: "text-indigo-600" }
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Small Business Owner",
      content: "PC Matic was slowing down my entire office network. Their team optimized everything in 30 minutes. Now it's faster than ever!",
      rating: 5,
      image: "👨‍💼",
      service: "PC Matic Care+"
    },
    {
      name: "Priya Sharma",
      role: "IT Manager at Tech Corp",
      content: "We had a critical virus outbreak. Their emergency team responded in 5 minutes and cleaned all 50 computers remotely. Amazing service!",
      rating: 5,
      image: "👩‍💼",
      service: "PC Matic Care+"
    },
    {
      name: "Amit Patel",
      role: "Freelance Designer",
      content: "The AI chat support saved us hours of customer service time. Great investment!",
      rating: 5,
      image: "👨‍💻",
      service: "AI Chat Support"
    },
    {
      name: "Neha Gupta",
      role: "E-commerce Owner",
      content: "Custom chatbot integration was smooth and works perfectly on my website. Customer queries dropped by 60%!",
      rating: 5,
      image: "👩‍💻",
      service: "AI Chatbot"
    },
    {
      name: "Vikram Singh",
      role: "Healthcare Provider",
      content: "24/7 support for our PC Matic enterprise deployment. Their team is always available and incredibly knowledgeable.",
      rating: 5,
      image: "👨‍⚕️",
      service: "PC Matic Care+"
    }
  ];

  const whyChooseUs = [
    {
      icon: "⚡",
      title: "Instant Response",
      description: "Average response time under 15 minutes, 24/7 availability",
      stats: "15 min avg"
    },
    {
      icon: "🔒",
      title: "Bank-Level Security",
      description: "256-bit encryption, secure remote sessions, never access data without permission",
      stats: "256-bit SSL"
    },
    {
      icon: "💰",
      title: "Money-back Guarantee",
      description: "30-day satisfaction guarantee on all plans, no questions asked",
      stats: "100% refund"
    },
    {
      icon: "🌍",
      title: "Global Support",
      description: "Available worldwide in 20+ languages, 365 days a year",
      stats: "20+ languages"
    },
    {
      icon: "🏆",
      title: "Certified Experts",
      description: "150+ certified technicians with 10+ years average experience",
      stats: "150+ experts"
    },
    {
      icon: "📊",
      title: "98% Success Rate",
      description: "First-call resolution rate, backed by our satisfaction guarantee",
      stats: "98% success"
    }
  ];

  const partners = [
    { name: "Microsoft", icon: "🔷" },
    { name: "Intel", icon: "💠" },
    { name: "Dell", icon: "💻" },
    { name: "HP", icon: "🖨️" },
    { name: "Lenovo", icon: "📱" },
    { name: "Asus", icon: "🎮" }
  ];

  const faqs = [
    {
      q: "How quickly can I get support?",
      a: "Our average response time is under 15 minutes. For urgent issues, use our emergency support for immediate assistance.",
      category: "General"
    },
    {
      q: "Do you offer refunds?",
      a: "Yes, we offer a 30-day money-back guarantee on all plans. If you're not satisfied, get a full refund.",
      category: "Billing"
    },
    {
      q: "Is remote support safe?",
      a: "Absolutely. We use bank-level 256-bit encryption and never access your data without explicit permission.",
      category: "Security"
    },
    {
      q: "What devices do you support?",
      a: "We support Windows, Mac, Android, and iOS devices. Our experts can help with any device issue.",
      category: "Technical"
    },
    {
      q: "Can you help with virus removal?",
      a: "Yes! Our experts specialize in virus, malware, and ransomware removal. Emergency service available.",
      category: "PC Matic"
    },
    {
      q: "Do you offer annual plans?",
      a: "Yes, annual plans come with 2 months free. Contact us for custom enterprise pricing.",
      category: "Billing"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-purple-900 text-white overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-400 rounded-full filter blur-3xl animate-pulse"></div>
        </div>
        
        <div className="container mx-auto px-4 py-20 md:py-28 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block bg-blue-500 bg-opacity-20 px-4 py-2 rounded-full text-sm font-semibold mb-6 animate-fade-in">
              🛡️ Trusted by 50,000+ Customers Worldwide
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-up">
              Expert Tech Support,
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300"> 24/7 Available</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-2xl mx-auto animate-slide-up">
              Get instant help for PC Matic Antivirus, AI Chat Support, and Custom Chatbot Solutions. 
              <span className="font-bold block mt-2">Average response: 15 minutes</span>
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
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
                link="/plans"
              />
              <Button 
                text="Emergency" 
                variant="primary" 
                size="lg"
                link="https://getchatsupport.live/"
              />
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center gap-8 mt-12 text-blue-200">
              <span className="flex items-center">🔒 256-bit Encryption</span>
              <span className="flex items-center">⭐ 4.9/5 Rating (5k+ reviews)</span>
              <span className="flex items-center">🏆 50k+ Happy Customers</span>
              <span className="flex items-center">⚡ 15 min Avg Response</span>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 w-full">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white" fillOpacity="0.1"/>
            <path d="M0 120L60 112.5C120 105 240 90 360 82.5C480 75 600 75 720 82.5C840 90 960 105 1080 112.5C1200 120 1320 120 1380 120L1440 120V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white" fillOpacity="0.2"/>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group hover:transform hover:scale-105 transition">
                <div className="text-4xl mb-3 group-hover:animate-bounce">{stat.icon}</div>
                <div className={`text-3xl font-bold ${stat.color}`}>{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">WHAT WE OFFER</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Support Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive technical support solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <div key={index} className="relative group">
                <Card {...service} />
                <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold opacity-0 group-hover:opacity-100 transition">
                  {service.stats}
                </div>
              </div>
            ))}
          </div>

          {/* Service Features */}
          <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl mb-2">🚀</div>
              <h3 className="font-semibold">24/7 Availability</h3>
              <p className="text-sm text-gray-600">Always here when you need us</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🔧</div>
              <h3 className="font-semibold">Certified Experts</h3>
              <p className="text-sm text-gray-600">150+ trained technicians</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">💰</div>
              <h3 className="font-semibold">Best Price Guarantee</h3>
              <p className="text-sm text-gray-600">We'll match any competitor</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Enhanced */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">WHY CUSTOMERS LOVE US</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're committed to providing the best support experience in the industry
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition group">
                <div className="flex items-start space-x-4">
                  <div className="text-5xl group-hover:scale-110 transition">{item.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-600 mb-3">{item.description}</p>
                    <div className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {item.stats}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Enhanced */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="text-white/80 font-semibold text-sm uppercase tracking-wider">SIMPLE PROCESS</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Get expert help in four simple steps
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-between max-w-5xl mx-auto">
            {[
              { step: "1", title: "Contact Us", desc: "Chat, call, or email us", icon: "📞", time: "< 2 min" },
              { step: "2", title: "Describe Issue", desc: "Tell us your problem", icon: "💬", time: "5 min" },
              { step: "3", title: "Connect Remotely", desc: "We access with permission", icon: "🖥️", time: "2 min" },
              { step: "4", title: "Get Solution", desc: "Your issue fixed", icon: "✅", time: "< 30 min" }
            ].map((item, index) => (
              <div key={index} className="text-center flex-1 relative group">
                <div className="relative">
                  <div className="w-24 h-24 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center text-4xl font-bold mx-auto mb-6 group-hover:scale-110 group-hover:bg-white/30 transition-all">
                    {item.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 bg-yellow-400 text-blue-900 w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                <p className="text-white/80 mb-2">{item.desc}</p>
                <div className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm">
                  ⏱️ {item.time}
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-full h-0.5 bg-white/30">
                    <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full"></div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-white/90 mb-4">Average total time: <span className="font-bold text-2xl">30 minutes</span></p>
            <Button 
              text="Start Now - It's Free" 
              variant="secondary" 
              size="lg"
              link="https://getchatsupport.live/"
            />
          </div>
        </div>
      </section>

      {/* Testimonials - Enhanced with Slider */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">TESTIMONIALS</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it - hear from our happy customers
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Main Testimonial */}
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-8">
              <div className="flex items-center mb-6">
                <div className="text-6xl mr-6">{testimonials[activeTestimonial].image}</div>
                <div>
                  <div className="text-2xl font-bold">{testimonials[activeTestimonial].name}</div>
                  <div className="text-gray-600">{testimonials[activeTestimonial].role}</div>
                  <div className="flex mt-2">
                    {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-xl">★</span>
                    ))}
                  </div>
                </div>
                <div className="ml-auto bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
                  {testimonials[activeTestimonial].service}
                </div>
              </div>
              <p className="text-xl text-gray-700 italic leading-relaxed">
                "{testimonials[activeTestimonial].content}"
              </p>
            </div>

            {/* Testimonial Navigation */}
            <div className="flex justify-center gap-4">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition ${
                    activeTestimonial === index 
                      ? 'bg-blue-600 w-6' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            {/* Rating Summary */}
            <div className="flex justify-center gap-8 mt-8 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-600">4.9/5</div>
                <div className="text-sm text-gray-600">Overall Rating</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600">5k+</div>
                <div className="text-sm text-gray-600">Reviews</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600">98%</div>
                <div className="text-sm text-gray-600">Would Recommend</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 bg-white border-y border-gray-200">
        <div className="container mx-auto px-4">
          <p className="text-center text-gray-500 mb-8">Trusted by leading companies worldwide</p>
          <div className="flex flex-wrap justify-center gap-12 items-center">
            {partners.map((partner, index) => (
              <div key={index} className="text-4xl opacity-50 hover:opacity-100 transition">
                {partner.icon}
                <span className="text-sm block text-center mt-2">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview - Enhanced */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">KNOWLEDGE BASE</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Quick answers to common questions about our services
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition group">
                <div className="flex items-start space-x-3">
                  <span className="text-2xl group-hover:scale-110 transition">❓</span>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2">{faq.q}</h3>
                    <p className="text-gray-600 text-sm mb-3">{faq.a}</p>
                    <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold">
                      {faq.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/faq" className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold group">
              View all 50+ FAQs 
              <span className="ml-2 group-hover:translate-x-1 transition">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Emergency Support Banner */}
      <section className="bg-red-50 py-12 border-t border-red-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between max-w-4xl mx-auto">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <span className="text-5xl animate-pulse">🚨</span>
              <div>
                <h3 className="text-2xl font-bold text-red-800">Emergency Support Available</h3>
                <p className="text-red-700">Critical virus? PC won't boot? Get immediate help.</p>
              </div>
            </div>
            <Button 
              text="Emergency Call" 
              variant="primary" 
              size="lg"
              link="https://getchatsupport.live/"
            />
          </div>
        </div>
      </section>

      {/* Final CTA - Enhanced */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join 50,000+ satisfied customers who trust us for their tech support needs. 
            <span className="font-bold block mt-2">Start your free consultation today!</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button 
              text="Get Support Now" 
              variant="secondary" 
              size="lg"
              link="https://getchatsupport.live/"
            />
            <Button 
              text="View Pricing" 
              variant="outline-white" 
              size="lg"
              link="/plans"
            />
            <Button 
              text="Call Now: +1 (800) 123-4567" 
              variant="primary" 
              size="lg"
              link="https://getchatsupport.live/"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-white/80">
            <span>✓ 30-day money-back guarantee</span>
            <span>✓ No hidden fees</span>
            <span>✓ 24/7 support</span>
            <span>✓ Certified experts</span>
          </div>

          {/* Live Stats */}
          <div className="mt-12 bg-white/10 backdrop-blur-lg rounded-full py-4 px-8 inline-flex gap-8">
            <div>
              <span className="font-bold text-2xl">47</span>
              <span className="text-white/80 ml-2">people viewing</span>
            </div>
            <div className="w-px bg-white/20"></div>
            <div>
              <span className="font-bold text-2xl">12</span>
              <span className="text-white/80 ml-2">active chats</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Trust Badges */}
      <section className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-400">
            <span>🔒 SSL Secure Connection</span>
            <span>⭐ 4.9/5 Trustpilot Rating</span>
            <span>🏆 Microsoft Partner</span>
            <span>💳 Secure Payments</span>
            <span>📞 24/7 Availability</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
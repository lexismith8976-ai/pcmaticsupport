import { Link } from 'react-router-dom';
import Button from '../ui/Button'; // 👈 YEH IMPORT MISSING THA

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'PC Matic Support', path: '/pc-matic-support' },
    { name: 'AI Chat Support', path: '/ai-chat-support' },
    { name: 'AI Chatbot', path: '/ai-chatbot' },
    { name: 'Plans & Pricing', path: '/plans' },
    { name: 'FAQ', path: '/faq' }
  ];

  const supportLinks = [
    { name: '24/7 Support', link: 'https://getchatsupport.live/' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'Live Chat', link: 'https://getchatsupport.live/' },
    { name: 'Email Support', path: '/contact' }
  ];

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 flex items-center">
              <span className="text-blue-400 mr-2">🛡️</span>
              PC Matic Support
            </h3>
            <p className="text-gray-400 mb-4">
              Professional tech support for PC Matic and AI solutions. Available 24/7 for all your needs.
            </p>
            <div className="flex space-x-4">
              {/* Social Icons */}
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">📘</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">🐦</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">📷</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">💼</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-blue-400 transition">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {supportLinks.map((link, index) => (
                <li key={index}>
                  {link.link ? (
                    <a 
                      href={link.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-blue-400 transition"
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link to={link.path!} className="text-gray-400 hover:text-blue-400 transition">
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Stay Updated</h4>
            <p className="text-gray-400 mb-4">Get latest updates and offers</p>
            <form className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Your email"
                className="px-4 py-2 bg-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <Button text="Subscribe" variant="primary" link="#" />
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} PC Matic Support. All rights reserved.</p>
          <div className="flex justify-center space-x-4 mt-4">
            <Link to="/privacy" className="hover:text-blue-400">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-blue-400">Terms of Service</Link>
            <Link to="/sitemap" className="hover:text-blue-400">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
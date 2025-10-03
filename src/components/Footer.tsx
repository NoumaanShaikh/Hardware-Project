import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function Footer() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <footer
      ref={ref}
      className={`bg-[#021B23] border-t border-[#0AB6BC]/20 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold bg-gradient-to-r from-[#0AB6BC] to-[#045C43] bg-clip-text text-transparent">
              HardwareHub
            </h3>
            <p className="text-[#F6F6F6]/60 text-sm leading-relaxed">
              Your trusted partner for professional hardware tools and equipment. Quality products for every project.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <button
                  key={idx}
                  className="w-10 h-10 rounded-lg bg-[#021B23] border border-[#0AB6BC]/20 flex items-center justify-center text-[#F6F6F6]/60 hover:text-[#0AB6BC] hover:border-[#0AB6BC] hover:shadow-lg hover:shadow-[#0AB6BC]/20 transition-all duration-200 hover:scale-110 transform"
                >
                  <Icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-[#F6F6F6] font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              {['About Us', 'Products', 'Categories', 'Corporate Orders', 'Careers'].map((link) => (
                <li key={link}>
                  <button className="text-[#F6F6F6]/60 text-sm hover:text-[#0AB6BC] transition-colors duration-200 hover:translate-x-1 transform inline-block">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-[#F6F6F6] font-semibold">Customer Service</h4>
            <ul className="space-y-2">
              {['Contact Us', 'Shipping Info', 'Returns', 'Track Order', 'FAQs'].map((link) => (
                <li key={link}>
                  <button className="text-[#F6F6F6]/60 text-sm hover:text-[#0AB6BC] transition-colors duration-200 hover:translate-x-1 transform inline-block">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-[#F6F6F6] font-semibold">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 text-[#F6F6F6]/60 text-sm">
                <MapPin className="w-5 h-5 text-[#0AB6BC] flex-shrink-0 mt-0.5" />
                <span>123 Hardware Street, Industrial District, NY 10001</span>
              </div>
              <div className="flex items-center space-x-3 text-[#F6F6F6]/60 text-sm">
                <Phone className="w-5 h-5 text-[#0AB6BC] flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-[#F6F6F6]/60 text-sm">
                <Mail className="w-5 h-5 text-[#0AB6BC] flex-shrink-0" />
                <span>support@hardwarehub.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#0AB6BC]/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-[#F6F6F6]/40 text-sm">
              © 2025 HardwareHub. All rights reserved.
            </p>
            <p className="text-[#F6F6F6]/60 text-sm">
              Built with ❤ By Noumaan Shaikh
            </p>
            <div className="flex space-x-6">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((link) => (
                <button
                  key={link}
                  className="text-[#F6F6F6]/40 text-sm hover:text-[#0AB6BC] transition-colors duration-200"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

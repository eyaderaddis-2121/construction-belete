import React from 'react';
import { Construction, Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-dark dark:bg-black text-white pt-20 pb-10 relative overflow-hidden transition-colors duration-300">
      {/* Decorative Gradient */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-orange/5 blur-[100px] -mr-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-brand-orange p-2 rounded-lg">
                <Construction className="text-white w-6 h-6" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight">
                Belete <span className="text-brand-orange">Construction</span>
              </span>
            </div>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Building excellence since 1998. We are committed to delivering high-quality construction services that exceed expectations.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-orange transition-all border border-white/10"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-brand-orange/30 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Services', 'Projects', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-gray-400 hover:text-brand-orange transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-orange/50"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-brand-orange/30 pb-2 inline-block">Our Services</h4>
            <ul className="space-y-4">
              {['Building Construction', 'Road Construction', 'Renovation Services', 'Engineering Consultancy'].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-gray-400 hover:text-brand-orange transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-orange/50"></span>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-brand-orange/30 pb-2 inline-block">Newsletter</h4>
            <p className="text-gray-400 mb-6">Subscribe to get the latest news and project updates.</p>
            <form className="relative">
              <input
                type="email"
                placeholder="Your email"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 outline-none focus:border-brand-orange transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-brand-orange text-white px-4 rounded-lg font-bold hover:bg-orange-600 transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Belete Construction Company. All rights reserved.
          </p>
          <div className="flex gap-8 text-gray-500 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
          <button
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full bg-brand-orange flex items-center justify-center text-white shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition-all"
          >
            <ArrowUp size={24} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white dark:bg-brand-dark transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-brand-orange font-bold uppercase tracking-widest text-sm mb-4">Contact Us</h2>
            <h3 className="text-4xl font-bold text-brand-dark dark:text-white mb-8">Let's Build Something <span className="text-brand-blue">Great Together</span></h3>
            <p className="text-gray-500 dark:text-gray-400 text-lg mb-12">
              Ready to start your next project? Get in touch with us today for a free consultation and quote. Our team is here to help you every step of the way.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-brand-orange/10 rounded-2xl flex items-center justify-center group-hover:bg-brand-orange transition-colors">
                  <Phone className="text-brand-orange group-hover:text-white transition-colors" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-brand-dark dark:text-white mb-1">Call Us</h4>
                  <p className="text-gray-500 dark:text-gray-400">+1 (234) 567-8900</p>
                  <p className="text-gray-500 dark:text-gray-400">+1 (234) 567-8901</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-brand-blue/10 rounded-2xl flex items-center justify-center group-hover:bg-brand-blue transition-colors">
                  <Mail className="text-brand-blue group-hover:text-white transition-colors" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-brand-dark dark:text-white mb-1">Email Us</h4>
                  <p className="text-gray-500 dark:text-gray-400">Beleteazazh@gmail.com</p>
                  <p className="text-gray-500 dark:text-gray-400">support@beleteconstruction.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center group-hover:bg-emerald-500 transition-colors">
                  <MapPin className="text-emerald-500 group-hover:text-white transition-colors" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-brand-dark dark:text-white mb-1">Our Location</h4>
                  <p className="text-gray-500 dark:text-gray-400">Addis Ababa, Ethiopia</p>
                  <p className="text-gray-500 dark:text-gray-400">Bole Sub-city, Woreda 03</p>
                </div>
              </div>
            </div>

            {/* Google Maps Placeholder */}
            <div className="mt-12 rounded-3xl overflow-hidden h-64 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 relative">
              <div className="absolute inset-0 flex items-center justify-center flex-col text-gray-400">
                <MapPin size={48} className="mb-2 opacity-20" />
                <p className="font-medium">Interactive Map Placeholder</p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000" 
                alt="Map" 
                className="w-full h-full object-cover opacity-40 grayscale"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gray-50 dark:bg-white/5 p-10 rounded-[40px] border border-gray-100 dark:border-white/10 shadow-xl"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-brand-dark dark:text-gray-200 mb-2">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-brand-dark dark:text-white focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-brand-dark dark:text-gray-200 mb-2">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-brand-dark dark:text-white focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 outline-none transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-brand-dark dark:text-gray-200 mb-2">Subject</label>
                <select className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-brand-dark dark:text-white focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 outline-none transition-all appearance-none">
                  <option className="dark:bg-brand-dark">General Inquiry</option>
                  <option className="dark:bg-brand-dark">Request a Quote</option>
                  <option className="dark:bg-brand-dark">Project Consultation</option>
                  <option className="dark:bg-brand-dark">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-brand-dark dark:text-gray-200 mb-2">Your Message</label>
                <textarea
                  rows={5}
                  placeholder="Tell us about your project..."
                  className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-brand-dark dark:text-white focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 outline-none transition-all resize-none"
                ></textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-brand-blue text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition-all"
              >
                Send Message <Send size={20} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Target, Eye } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white dark:bg-brand-dark overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000"
                alt="Construction Team"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-brand-blue text-white p-8 rounded-3xl shadow-xl z-20 hidden md:block">
              <p className="text-4xl font-bold mb-1">25+</p>
              <p className="text-sm font-medium opacity-80 uppercase tracking-wider">Years of Experience</p>
            </div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-orange/10 rounded-full blur-3xl"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-brand-orange font-bold uppercase tracking-widest text-sm mb-4">About Our Company</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-brand-dark dark:text-white mb-8 leading-tight">
              We Build Structures That <span className="text-brand-blue">Last a Lifetime</span>
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-10 leading-relaxed">
              Belete Construction Company has been a leader in the industry for over two decades. We pride ourselves on our commitment to quality, safety, and innovation. Our team of expert engineers and craftsmen work tirelessly to bring your vision to life, ensuring every project meets the highest standards of excellence.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-2xl border border-gray-100 dark:border-white/10 hover:border-brand-orange/30 transition-colors">
                <div className="w-12 h-12 bg-brand-orange/10 rounded-xl flex items-center justify-center mb-4">
                  <Target className="text-brand-orange" size={24} />
                </div>
                <h4 className="text-xl font-bold mb-2 dark:text-white">Our Mission</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm">To provide superior construction services through innovation, integrity, and a commitment to excellence.</p>
              </div>
              <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-2xl border border-gray-100 dark:border-white/10 hover:border-brand-blue/30 transition-colors">
                <div className="w-12 h-12 bg-brand-blue/10 rounded-xl flex items-center justify-center mb-4">
                  <Eye className="text-brand-blue" size={24} />
                </div>
                <h4 className="text-xl font-bold mb-2 dark:text-white">Our Vision</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm">To be the most trusted and preferred construction partner, shaping the landscapes of tomorrow.</p>
              </div>
            </div>

            <ul className="mt-10 space-y-4">
              {['Quality Control System', 'Expert Professional Workers', 'Modern Technology & Equipment', 'Safety First Approach'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-brand-dark dark:text-gray-200 font-medium">
                  <CheckCircle2 className="text-brand-orange" size={20} />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

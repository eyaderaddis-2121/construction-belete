import React from 'react';
import { motion } from 'motion/react';
import { Building2, Route, Wrench, HardHat, ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Building Construction',
    description: 'Specializing in residential, commercial, and industrial buildings with precision and quality.',
    icon: Building2,
    color: 'bg-orange-500',
    lightColor: 'bg-orange-50',
    textColor: 'text-orange-600'
  },
  {
    title: 'Road Construction',
    description: 'Developing durable infrastructure and highways that connect communities and facilitate growth.',
    icon: Route,
    color: 'bg-blue-600',
    lightColor: 'bg-blue-50',
    textColor: 'text-blue-600'
  },
  {
    title: 'Renovation Services',
    description: 'Transforming existing structures into modern masterpieces through expert renovation and remodeling.',
    icon: Wrench,
    color: 'bg-emerald-500',
    lightColor: 'bg-emerald-50',
    textColor: 'text-emerald-600'
  },
  {
    title: 'Engineering Consultancy',
    description: 'Providing expert technical advice and innovative solutions for complex engineering challenges.',
    icon: HardHat,
    color: 'bg-purple-600',
    lightColor: 'bg-purple-50',
    textColor: 'text-purple-600'
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-black/20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-brand-orange font-bold uppercase tracking-widest text-sm mb-4">Our Services</h2>
            <h3 className="text-4xl font-bold text-brand-dark dark:text-white mb-6">Comprehensive Construction Solutions</h3>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              We offer a wide range of services tailored to meet the diverse needs of our clients, ensuring quality and reliability in every project.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-white/5 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all group border border-gray-100 dark:border-white/10"
            >
              <div className={`${service.lightColor} dark:bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className={service.textColor} size={32} />
              </div>
              <h4 className="text-xl font-bold text-brand-dark dark:text-white mb-4">{service.title}</h4>
              <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
                {service.description}
              </p>
              <a
                href="#contact"
                className={`flex items-center gap-2 font-bold ${service.textColor} hover:gap-3 transition-all`}
              >
                Learn More <ArrowRight size={18} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

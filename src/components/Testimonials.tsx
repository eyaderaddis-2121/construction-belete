import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Abebe Kebede',
    role: 'CEO, Addis Tech',
    content: 'Belete Construction delivered our office building in Addis Ababa ahead of schedule and with impeccable quality. Their attention to detail is truly world-class.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=abebe'
  },
  {
    name: 'Selamawit Tesfaye',
    role: 'Real Estate Developer',
    content: 'The renovation of our luxury apartments in Bole was handled with such care and professionalism. We couldn\'t be happier with the results!',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=selam'
  },
  {
    name: 'Dawit Mengistu',
    role: 'Infrastructure Consultant',
    content: 'Working with Belete Construction on the road expansion project was a breeze. They are reliable, transparent, and highly skilled in the Ethiopian context.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=dawit'
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-brand-blue dark:bg-brand-dark relative overflow-hidden transition-colors duration-300">
      {/* Background Patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 border-4 border-white rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 border-4 border-white rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-brand-orange font-bold uppercase tracking-widest text-sm mb-4">Testimonials</h2>
          <h3 className="text-4xl font-bold text-white mb-6">What Our Clients Say</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-3xl relative hover:bg-white/15 transition-all"
            >
              <Quote className="absolute top-6 right-8 text-white/10" size={64} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-brand-orange text-brand-orange" />
                ))}
              </div>

              <p className="text-white/90 text-lg mb-8 italic leading-relaxed">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full border-2 border-brand-orange"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-white/60 dark:text-gray-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

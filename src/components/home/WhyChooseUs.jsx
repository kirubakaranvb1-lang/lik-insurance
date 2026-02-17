import React from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  ShieldCheck,
  Headphones,
  Award,
  Users,
  Smartphone,
} from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, isHighlighted = false }) => {
  return (
    <motion.div
      whileHover={{ y: -5, boxShadow: '0 10px 30px -10px rgba(255, 215, 0, 0.1)' }}
      className={`relative p-8 rounded-2xl border transition-all duration-300 h-full flex flex-col items-start gap-4 group 
        ${isHighlighted
          ? 'bg-lik-green-dark/50 border-lik-gold shadow-lg ring-1 ring-lik-gold/30 backdrop-blur-sm'
          : 'bg-lik-green-dark/30 border-lik-gold/10 hover:border-lik-gold/30 backdrop-blur-sm'
        }`}
    >
      <div
        className={`p-3 rounded-xl transition-colors duration-300 ${isHighlighted ? 'bg-lik-gold text-lik-green' : 'bg-lik-green-dark text-lik-gold group-hover:bg-lik-gold group-hover:text-lik-green'
          }`}
      >
        <Icon size={28} strokeWidth={1.5} />
      </div>

      <div>
        <h3 className="text-xl font-bold text-lik-gold mb-2 font-display tracking-tight">
          {title}
        </h3>
        <p className="text-lik-gold-light/70 leading-relaxed text-sm">
          {description}
        </p>
      </div>

      {isHighlighted && (
        <div className="absolute top-4 right-4">
          <span className="flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lik-gold opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-lik-gold"></span>
          </span>
        </div>
      )}
    </motion.div>
  );
};

const WhyChooseUs = () => {
  const features = [
    {
      icon: Clock,
      title: '48-Hour Claim Settlement',
      description: 'We understand that waiting is hard. That’s why we settle valid claims within 48 hours, guaranteed.',
    },
    {
      icon: ShieldCheck,
      title: '97.8% Settlement Rate',
      description: 'Industry-leading claim settlement ratio. Your family’s future is safe with our consistent reliability.',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Real humans, always ready to help. Whether it’s 2 PM or 2 AM, we’re just a call or click away.',
      isHighlighted: true,
    },
    {
      icon: Award,
      title: 'Award-Winning Service',
      description: 'Recognized globally for excellence in customer innovation, transparency, and trust.',
    },
    {
      icon: Users,
      title: '200+ Expert Agents',
      description: 'Our certified agents guide you through every step, ensuring you get the perfect plan for your needs.',
    },
    {
      icon: Smartphone,
      title: 'Digital-First Process',
      description: '100% paperless onboarding. Manage your policy, pay premiums, and file claims—all from our app.',
    },
  ];

  return (
    <section className="py-24 bg-lik-green relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[5%] w-[40%] h-[40%] bg-lik-gold/5 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-lik-gold/10 rounded-full blur-3xl opacity-40"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lik-gold/10 border border-lik-gold/20 text-lik-gold text-xs font-semibold uppercase tracking-wider mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-lik-gold"></span>
            Why Choose Us
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-display text-lik-gold mb-6"
          >
            Why Families Trust LIK
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-lik-gold-light/80"
          >
            We combine modern technology with old-fashioned values to give you fast, fair, and reliable insurance service.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.3 }}
              className="h-full"
            >
              <FeatureCard {...feature} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

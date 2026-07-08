import React from 'react';
import { motion } from 'framer-motion';

const StatsSection = () => {
  const stats = [
    { number: "10+", label: "Événements créés" },
    { number: "98%", label: "Clients satisfaits" },
    { number: "+5", label: "Années d'expérience" },
    { number: "20+", label: "Partenaires de confiance" }
  ];

  return (
    <section className="section-padding bg-gradient-to-r from-rose-400 via-purple-400 to-indigo-400 text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Quelques chiffres qui nous rendent fières
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Chaque événement créé, chaque sourire provoqué, chaque émotion partagée 
            contribue à notre mission de donner du sens aux célébrations.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
              <div className="text-sm opacity-90">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;